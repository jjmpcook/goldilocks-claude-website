import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import {
  connectionDescription,
  filterHotels,
  hasSeparateBedrooms,
  matchingRooms,
  roomLayout,
} from "../src/data/room-layout.ts";
import { roomLayoutColumns, roomLayoutSchema } from "./lib/room-layout.mjs";

const base = {
  id: "room",
  slug: "room",
  roomType: "Room",
  maxOccupancy: 5,
  beds: "Beds",
  bathrooms: 1,
  sizeSqFt: null,
  connectingStatus: "single_unit",
  fifthBedDetails: "Sofa bed",
  description: null,
  lastVerifiedAt: null,
};
const room = (values) => ({ ...base, ...values });

test("verified sleeping arrangements and unknowns", () => {
  const cases = [
    [{}, "unknown", null],
    [{ enclosedBedrooms: 0, additionalSleepingSpaces: 0 }, "shared", false],
    [{ enclosedBedrooms: 1, additionalSleepingSpaces: 1 }, "one_bedroom", true],
    [{ enclosedBedrooms: 1, additionalSleepingSpaces: 0 }, "unknown", false],
    [{ enclosedBedrooms: 1 }, "unknown", null],
    [{ enclosedBedrooms: 2 }, "two_bedroom", true],
    [{ enclosedBedrooms: 3 }, "three_bedroom", true],
    [{ enclosedBedrooms: 4 }, "three_bedroom", true],
    [{ connectingStatus: "adjoining", enclosedBedrooms: 2 }, "adjoining", false],
    [{ connectingStatus: "unknown", enclosedBedrooms: 2 }, "unknown", null],
    [{ connectingStatus: "connecting", enclosedBedrooms: 2 }, "connecting", null],
    [
      { connectingStatus: "connecting", enclosedBedrooms: 2, connectionGuarantee: "request_only" },
      "connecting",
      null,
    ],
    [
      { connectingStatus: "connecting", enclosedBedrooms: 2, connectionGuarantee: "guaranteed" },
      "connecting",
      true,
    ],
    [{ connectingStatus: "connecting", connectionGuarantee: "guaranteed" }, "connecting", null],
  ];
  for (const [values, layout, eligible] of cases) {
    assert.equal(roomLayout(room(values)), layout, JSON.stringify(values));
    assert.equal(hasSeparateBedrooms(room(values)), eligible, JSON.stringify(values));
  }
  assert.equal(
    roomLayout(room({ roomType: "Two-bedroom suite" })),
    "unknown",
    "never infer from a title",
  );
});

test("occupancy and layout must match the same room, and the summary shows that option", () => {
  const smallSuite = room({ id: "small", enclosedBedrooms: 2, maxOccupancy: 4 });
  const largeShared = room({ id: "shared", enclosedBedrooms: 0, maxOccupancy: 8 });
  const filters = { occupancy: 5, separateBedrooms: true };
  assert.deepEqual(matchingRooms([smallSuite, largeShared], filters), []);
  assert.deepEqual(
    filterHotels([{ id: "hotel", roomOptions: [smallSuite, largeShared] }], filters),
    [],
  );
  const suite = room({
    id: "suite",
    roomType: "Matching family suite",
    enclosedBedrooms: 2,
    maxOccupancy: 6,
  });
  const [hotel] = filterHotels([{ id: "hotel", roomOptions: [largeShared, suite] }], filters);
  assert.equal(hotel.roomType, suite.roomType);
  assert.equal(hotel.roomOptions[0].id, "suite");
  assert.match(hotel.fitNote, /^Sleeps 6/);
  assert.equal(matchingRooms([largeShared], { occupancy: 8, separateBedrooms: false }).length, 1);
  assert.equal(matchingRooms([largeShared], { occupancy: 9, separateBedrooms: false }).length, 0);
});

test("guest minimum includes every hotel with an equal or larger room option", () => {
  const hotels = [4, 5, 6, 8].map((capacity) => ({
    id: `hotel-${capacity}`,
    roomOptions: [room({ maxOccupancy: capacity })],
  }));
  // A hotel's first option can be too small while another one qualifies.
  hotels.push({
    id: "later-match",
    roomOptions: [room({ maxOccupancy: 4 }), room({ maxOccupancy: 7 })],
  });
  for (const minimum of [5, 6, 8, 9]) {
    const matches = filterHotels(hotels, { occupancy: minimum, separateBedrooms: false });
    assert.deepEqual(
      matches.map((hotel) => hotel.id),
      hotels
        .filter((hotel) => hotel.roomOptions.some((option) => option.maxOccupancy >= minimum))
        .map((hotel) => hotel.id),
    );
    for (const hotel of matches)
      assert.ok(hotel.roomOptions.every((option) => option.maxOccupancy >= minimum));
  }
  assert.equal(filterHotels(hotels, { occupancy: 5, separateBedrooms: false }).length, 4);
});

test("connection guarantee is distinct from physical arrangement", () => {
  assert.equal(connectionDescription(base), "Not applicable");
  assert.match(
    connectionDescription(
      room({ connectingStatus: "connecting", connectionGuarantee: "request_only" }),
    ),
    /not guaranteed/,
  );
  assert.match(connectionDescription(room({ connectingStatus: "connecting" })), /not verified/);
  assert.match(
    connectionDescription(room({ connectingStatus: "adjoining" })),
    /No interior connection/,
  );
});

test("import validation and omitted values preserve existing classifications", () => {
  for (const value of [-1, 0.5, 51, "2"])
    assert.equal(roomLayoutSchema.safeParse({ enclosedBedrooms: value }).success, false);
  assert.equal(roomLayoutSchema.safeParse({ connectionGuarantee: "probably" }).success, false);
  assert.deepEqual(roomLayoutColumns(roomLayoutSchema.parse({})), {});
  assert.deepEqual(
    roomLayoutColumns(
      roomLayoutSchema.parse({ enclosedBedrooms: null, additionalSleepingSpaces: 0 }),
    ),
    { enclosed_bedrooms: null, additional_sleeping_spaces: 0 },
  );
});

test("Ampersand Science Family Suite has two bedrooms; capacity and age restrictions preserved", async () => {
  const hotel = JSON.parse(
    await readFile(new URL("./fixtures/ampersand-science-family-suite.json", import.meta.url)),
  );
  const science = room(hotel.roomOptions.find((r) => r.slug === "science-family-suite"));
  assert.equal(science.maxOccupancy, 5);
  assert.match(science.fifthBedDetails, /2 adults and 3 children aged 12 and under/);
  assert.equal(roomLayout(science), "two_bedroom");
  assert.equal(hasSeparateBedrooms(science), true);
  assert.equal(connectionDescription(science), "Not applicable");
  assert.equal(
    science.sleepingArrangement,
    "Separate adult and children's bedrooms within one suite.",
  );
});

test("five responsive accessible SVGs and exact Ampersand rendering", async () => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true },
    resolve: { alias: { "@": new URL("../src", import.meta.url).pathname } },
    oxc: { jsx: { runtime: "automatic" } },
  });
  try {
    const { RoomLayoutDiagram } = await server.ssrLoadModule(
      "/src/components/rooms/RoomLayoutDiagram.tsx",
    );
    const { RoomLayoutDetails } = await server.ssrLoadModule(
      "/src/components/rooms/RoomLayoutDetails.tsx",
    );
    for (const layout of ["shared", "one_bedroom", "two_bedroom", "connecting", "adjoining"]) {
      const html = renderToStaticMarkup(createElement(RoomLayoutDiagram, { layout }));
      assert.match(html, /viewBox="0 0 280 180"/);
      assert.match(html, /role="img" aria-labelledby=/);
      assert.match(html, /<title id=/);
      assert.match(html, /conceptual layout, not a hotel floorplan/);
      if (layout === "connecting") assert.match(html, /Interior connecting door/);
      if (layout === "adjoining") assert.match(html, /separate entrances/);
    }
    assert.equal(renderToStaticMarkup(createElement(RoomLayoutDiagram, { layout: "unknown" })), "");
    const source = JSON.parse(
      await readFile(new URL("./fixtures/ampersand-science-family-suite.json", import.meta.url)),
    );
    const html = renderToStaticMarkup(
      createElement(RoomLayoutDetails, { room: room(source.roomOptions[0]) }),
    );
    assert.match(html, /Two-bedroom family suite/);
    assert.match(html, /Separate adult and children&#x27;s bedrooms within one suite/);
    assert.match(html, /Not applicable/);
    assert.match(html, /Bedroom 2/);
    assert.doesNotMatch(html, /Not connecting/);
  } finally {
    await server.close();
  }
});

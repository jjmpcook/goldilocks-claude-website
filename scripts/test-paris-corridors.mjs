import assert from "node:assert/strict";
import { test } from "node:test";
import { corridorRoom, corridorCopy, hasListingAccess } from "../src/data/corridor-rooms.ts";
import {
  roomLayout,
  hasSeparateBedrooms,
  matchingRooms,
  heroSummary,
  setupAndConnection,
} from "../src/data/room-layout.ts";

const room = (fields) => ({
  maxOccupancy: 6,
  beds: "King",
  sleepingSpaces: [{ connectsToNext: true }],
  ...fields,
});

test("reviewed Paris corridor rooms stay listed without qualifying as verified connections", () => {
  for (const [hotel, slug] of [
    ["pavillon-des-lettres", "family-rooms"],
    ["pavillon-faubourg-saint-germain", "family-junior-suite"],
    ["pavillon-faubourg-saint-germain", "family-suite"],
  ]) {
    assert.ok(hasListingAccess("unknown", corridorRoom("paris", hotel, slug)));
    assert.equal(corridorRoom("london", hotel, slug), false);
    assert.equal(corridorRoom("paris", hotel, "new-room"), false);
    for (const status of ["connecting", "unknown"]) {
      const option = corridorCopy(
        room({
          slug,
          connectingStatus: status,
          connectionGuarantee: "guaranteed",
          enclosedBedrooms: 2,
        }),
      );
      assert.equal(option.maxOccupancy, slug === "family-suite" ? 5 : 6);
      assert.equal(option.sleepingSpaces[0].connectsToNext, false);
      assert.match(setupAndConnection(option), /Direct door unconfirmed/);
      assert.equal(roomLayout(option), "corridor");
      assert.equal(hasSeparateBedrooms(option), null);
      assert.equal(matchingRooms([option], { occupancy: 5, separateBedrooms: false }).length, 1);
      assert.equal(matchingRooms([option], { occupancy: 5, separateBedrooms: true }).length, 0);
      assert.doesNotMatch(heroSummary([option]), /connecting/i);
    }
  }
  assert.equal(hasListingAccess("unknown", false), false);
  assert.equal(hasListingAccess("", true), false);
  assert.equal(hasListingAccess("tbd", true), false);
});

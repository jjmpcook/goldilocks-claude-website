import type { RoomOption } from "@/data/listing-types";
import {
  connectionDescription,
  hasSeparateBedrooms,
  layoutLabels,
  roomLayout,
  sleepingDescription,
} from "@/data/room-layout";
import { RoomLayoutDiagram } from "./RoomLayoutDiagram";

export function RoomLayoutDetails({ room }: { room: RoomOption }) {
  const layout = roomLayout(room);
  const separate = hasSeparateBedrooms(room);
  // The requested example is a two-bedroom family suite, rather than a connection label.
  const label =
    layout === "two_bedroom" && /family suite/i.test(room.roomType)
      ? "Two-bedroom family suite"
      : layoutLabels[layout];
  const entries = [
    ["Room layout", label],
    ["Sleeping arrangement", sleepingDescription(room)],
    ["Separate bedroom(s)", separate === null ? "Not verified" : separate ? "Yes" : "No"],
    ["Connecting rooms", connectionDescription(room)],
  ];
  return (
    <div className="mt-6 grid gap-5 border-y border-chocolate/20 py-5 sm:grid-cols-[1fr_10rem]">
      <dl className="grid gap-4">
        {entries.map(([title, text]) => (
          <div key={title}>
            <dt className="eyebrow text-muted-foreground">{title}</dt>
            <dd className="mt-1 text-sm text-chocolate">{text}</dd>
          </div>
        ))}
      </dl>
      {layout !== "unknown" && layout !== "three_bedroom" && (
        <figure className="w-full max-w-48 self-start">
          <RoomLayoutDiagram layout={layout} />
          <figcaption className="mt-1 text-xs text-muted-foreground">
            Conceptual layout, not a hotel floorplan
          </figcaption>
        </figure>
      )}
    </div>
  );
}

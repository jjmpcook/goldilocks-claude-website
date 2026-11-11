import { Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RoomLayoutDiagram } from "./RoomLayoutDiagram";
import { layoutLabels, type RoomLayout } from "@/data/room-layout";

const examples: { layout: RoomLayout; description: string }[] = [
  { layout: "shared", description: "Beds in one open space, without an enclosed bedroom." },
  {
    layout: "one_bedroom",
    description: "An enclosed bedroom plus a separate living area with a sofa bed.",
  },
  {
    layout: "two_bedroom",
    description:
      "Two enclosed bedrooms within one suite. Suites with three or more bedrooms also qualify.",
  },
  {
    layout: "connecting",
    description:
      "Two rooms joined by an interior door. Only verified sleeping spaces with a guaranteed connection qualify for this filter.",
  },
  {
    layout: "adjoining",
    description: "Separate hallway entrances with no interior connection. These do not qualify.",
  },
];

export function LayoutExplainer() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Learn about room layouts"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-chocolate hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Info size={18} aria-hidden="true" />
        </button>
      </DialogTrigger>
      <DialogContent className="wes max-h-[85dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto border-chocolate bg-cream text-chocolate sm:rounded-none">
        <DialogTitle className="gl-heading pr-6">Find your just-right layout</DialogTitle>
        <DialogDescription className="gl-body-sm text-muted-foreground">
          Separate bedroom(s) means at least one enclosed bedroom plus another physically separate
          sleeping space. Unverified layouts and request-only connections are excluded. These are
          conceptual diagrams, not verified hotel floorplans.
        </DialogDescription>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {examples.map(({ layout, description }) => (
            <figure key={layout}>
              <RoomLayoutDiagram layout={layout} />
              <figcaption>
                <h3 className="gl-heading-sm mt-2">{layoutLabels[layout]}</h3>
                <p className="gl-body-sm mt-2 text-muted-foreground">{description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

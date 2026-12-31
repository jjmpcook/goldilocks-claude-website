import { useId } from "react";
import { layoutLabels, type RoomLayout } from "@/data/room-layout";

/** Conceptual arrangements only; never a representation of a hotel's floorplan. */
export function RoomLayoutDiagram({
  layout,
  className = "",
}: {
  layout: RoomLayout;
  className?: string;
}) {
  const titleId = useId();
  if (layout === "corridor" || layout === "unknown" || layout === "three_bedroom") return null;
  const divided = layout !== "shared";
  const hallway = layout === "adjoining" || layout === "connecting";
  return (
    <svg
      viewBox="0 0 280 180"
      role="img"
      aria-labelledby={titleId}
      className={`h-auto w-full text-chocolate ${className}`}
      fill="none"
    >
      <title
        id={titleId}
      >{`${layoutLabels[layout]} — conceptual layout, not a hotel floorplan`}</title>
      <rect x="2" y="2" width="276" height="176" rx="8" className="fill-cream" />
      <rect
        x="18"
        y="18"
        width="244"
        height={hallway ? 112 : 144}
        rx="2"
        stroke="currentColor"
        strokeWidth="3"
      />
      {divided && (
        <path
          d={
            layout === "adjoining"
              ? "M140 18V130"
              : hallway
                ? "M140 18V76 M140 108V130"
                : "M140 18V76 M140 108V162"
          }
          stroke="currentColor"
          strokeWidth="3"
        />
      )}
      {divided && !hallway && (
        <path
          d="M140 108h-30a30 30 0 0 1 30-30"
          stroke="currentColor"
          strokeWidth="1.5"
          className="stroke-goldenrod-ink"
        />
      )}
      {layout === "connecting" && (
        <>
          <path d="M140 108V130" stroke="currentColor" strokeWidth="3" />
          <path
            d="M140 108h30a30 30 0 0 0-30-30"
            stroke="currentColor"
            strokeWidth="1.5"
            className="stroke-goldenrod-ink"
          />
          <text x="140" y="151" textAnchor="middle" fontSize="10" fill="currentColor">
            Interior connecting door
          </text>
        </>
      )}
      <Bed x={42} y={38} />
      {layout === "one_bedroom" ? (
        <>
          <rect
            x="173"
            y="49"
            width="64"
            height="38"
            rx="5"
            className="fill-blush"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M180 52v27h50V52 M180 66h50" stroke="currentColor" />
          <text x="203" y="119" textAnchor="middle" fontSize="11" fill="currentColor">
            Sofa bed
          </text>
        </>
      ) : (
        <Bed x={181} y={38} />
      )}
      {layout === "shared" && (
        <text x="140" y="139" textAnchor="middle" fontSize="11" fill="currentColor">
          One open sleeping space
        </text>
      )}
      {layout === "two_bedroom" && (
        <>
          <text x="77" y="137" textAnchor="middle" fontSize="11" fill="currentColor">
            Bedroom 1
          </text>
          <text x="206" y="137" textAnchor="middle" fontSize="11" fill="currentColor">
            Bedroom 2
          </text>
        </>
      )}
      {hallway && (
        <>
          <path d="M62 130h30 M188 130h30" className="stroke-cream" strokeWidth="5" />
          <path
            d="M62 130v-26a26 26 0 0 1 26 26 M188 130v-26a26 26 0 0 1 26 26"
            className="stroke-goldenrod-ink"
            strokeWidth="1.5"
          />
          {layout === "adjoining" && (
            <text x="140" y="157" textAnchor="middle" fontSize="11" fill="currentColor">
              Hotel hallway · separate entrances
            </text>
          )}
        </>
      )}
    </svg>
  );
}

function Bed({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1.5">
      <rect width="55" height="64" rx="3" className="fill-blush" />
      <rect x="5" y="5" width="20" height="14" rx="2" className="fill-cream" />
      <rect x="30" y="5" width="20" height="14" rx="2" className="fill-cream" />
      <path d="M0 26h55" />
    </g>
  );
}

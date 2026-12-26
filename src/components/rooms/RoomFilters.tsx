import { useId } from "react";
import { LayoutExplainer } from "./LayoutExplainer";
import type { RoomFilters as Filters } from "@/data/room-layout";

export function RoomFilters({
  value,
  onChange,
  count,
}: {
  value: Filters;
  onChange: (value: Filters) => void;
  count: number;
}) {
  const id = useId();
  return (
    <div className="my-8 border-y border-chocolate/20 py-5">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
        <label className="gl-body-sm flex flex-col items-start gap-2" htmlFor={id}>
          Minimum guests
          <input
            id={id}
            type="number"
            min="1"
            max="100"
            step="1"
            value={value.occupancy}
            onChange={(event) =>
              onChange({
                ...value,
                occupancy: Math.min(100, Math.max(1, Math.floor(Number(event.target.value) || 1))),
              })
            }
            className="min-h-11 w-20 border border-chocolate/30 bg-cream px-3 text-chocolate"
          />
        </label>
        <div className="flex items-center">
          <label className="gl-body-sm flex min-h-11 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={value.separateBedrooms}
              onChange={(event) => onChange({ ...value, separateBedrooms: event.target.checked })}
              className="h-5 w-5 accent-chocolate"
            />
            Separate bedroom(s)
          </label>
          <LayoutExplainer />
        </div>
        <button
          type="button"
          onClick={() => onChange({ occupancy: 5, separateBedrooms: false })}
          className="gl-caption min-h-11 underline underline-offset-4"
        >
          Reset filters
        </button>
      </div>
      <p role="status" className="gl-body-sm mt-3 text-muted-foreground">
        {count} {count === 1 ? "hotel has" : "hotels have"} a room for {value.occupancy}{" "}
        {value.occupancy === 1 ? "guest" : "guests"} or more
        {value.separateBedrooms ? " and separate bedrooms" : ""}.
      </p>
      {!count && (
        <div className="mt-5 border border-border bg-card p-6">
          <p className="gl-body text-chocolate">No rooms match these filters.</p>
          <p className="gl-body-sm mt-2 text-muted-foreground">
            Try fewer than {value.occupancy} guests
            {value.separateBedrooms ? " or include rooms without separate bedrooms" : ""}.
          </p>
          <button
            type="button"
            onClick={() => onChange({ occupancy: 5, separateBedrooms: false })}
            className="secondary-cta mt-4"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

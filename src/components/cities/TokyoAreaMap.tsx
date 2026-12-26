import { Link } from "@tanstack/react-router";
import { cityMaps } from "@/content/city-maps";
import { tokyoAreaMaps } from "@/content/tokyo-area-maps";
import type { HotelAreaGroup } from "@/data/city-areas";
import { HotelMarker, MapCredits, StreetArtwork } from "./LondonHotelMap";
import { landmark, streetPlan } from "./map-data";

export function TokyoAreaMap({ group }: { group: HotelAreaGroup }) {
  const sheet = tokyoAreaMaps[group.id];
  const areas = cityMaps["tokyo"]?.areas ?? [];
  const single =
    group.id === "akasaka-roppongi" ? areas.find((area) => area.id === "akasaka") : undefined;
  const plan = sheet?.plan ?? single?.plan;
  const src = sheet?.src ?? (single && streetPlan("tokyo", single.id));
  const icon = sheet?.icon ?? single?.id;
  if (!src || !plan || !icon) return null;

  // The filtered cards determine both the pins and the neighborhood links.
  const pins = group.hotels.flatMap(({ slug, name }, index) => {
    const area = areas.find((a) => Object.hasOwn(a.pins, slug));
    const pin = area?.pins[slug];
    if (!area || !pin) return [];
    const point = sheet?.points[slug];
    if (sheet && !point) return [];
    const [x, y, side, pinX = x, pinY = y] = point ?? ([pin.x, pin.y, pin.side] as const);
    return [
      {
        slug,
        name,
        area,
        number: index + 1,
        label: pin.label,
        street: pin.street,
        x,
        y,
        side,
        pinX,
        pinY,
      },
    ];
  });
  if (!pins.length) return null;
  const guides = [...new Set(pins.map((pin) => pin.area))];

  return (
    <figure className="tokyo-area-map mt-5" aria-label={`Hotel map of ${group.name}`}>
      <div>
        <div className="london-street-map">
          <img
            src={src}
            alt={`Street map of ${group.name}, Tokyo`}
            loading="lazy"
            width="1000"
            height="840"
            className="absolute inset-0 size-full"
          />
          <svg viewBox="0 0 1000 840" className="london-streets relative" aria-hidden="true">
            <StreetArtwork plan={plan} icon={landmark("tokyo", icon)} />
            {pins.map(
              ({ slug, x, y, pinX, pinY }) =>
                (x !== pinX || y !== pinY) && (
                  <g key={slug} stroke="var(--ink)" strokeWidth={3}>
                    <path d={`M${x} ${y}L${pinX} ${pinY - 4}`} strokeDasharray="5 4" />
                    <circle cx={x} cy={y} r="6" fill="#fffaf0" />
                  </g>
                ),
            )}
          </svg>
          {pins.map(({ slug, name, number, x, y, pinX, pinY, street, side, label }) => (
            <Link
              key={slug}
              className="london-hotel-pin"
              to="/destinations/$city/$hotel"
              params={{ city: "tokyo", hotel: slug }}
              aria-label={`${number}. ${name}, ${street}`}
              style={{ left: `${pinX / 10}%`, top: `${pinY / 8.4}%` }}
            >
              <HotelMarker number={number} label={label} side={side} />
              {/* Extend the same link to the dot at the other end of the leader.
                  The street sheet is 1000 units wide, so 10 units equal 1cqw on both axes. */}
              {(x !== pinX || y !== pinY) && (
                <i
                  aria-hidden="true"
                  className="absolute size-[2.6cqw] -translate-1/2 rounded-full"
                  style={{
                    left: `calc(50% + ${(x - pinX) / 10}cqw)`,
                    top: `calc(100% + ${(y - pinY) / 10}cqw)`,
                  }}
                />
              )}
            </Link>
          ))}
        </div>
        <MapCredits />
      </div>
      <figcaption>
        <p className="gl-body-sm">Select a pin to see rooms.</p>
        <p className="eyebrow mt-5 text-goldenrod-ink">Neighborhood maps</p>
        <ul>
          {guides.map(({ id, name, blurb }) => (
            <li key={id}>
              <Link
                to="/destinations/$city/neighborhoods/$neighborhood"
                params={{ city: "tokyo", neighborhood: id }}
                hash={`map-${id}`}
                className="gl-heading-sm inline-flex items-center gap-2 text-chocolate underline decoration-chocolate/30 underline-offset-4 hover:text-ember"
              >
                {name} <span aria-hidden>→</span>
              </Link>
              <p className="gl-body-sm mt-1 text-muted-foreground">{blurb}</p>
            </li>
          ))}
        </ul>
        <p className="gl-body-sm mt-4 text-muted-foreground italic">
          Hotel locations are approximate.
        </p>
      </figcaption>
    </figure>
  );
}

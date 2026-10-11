import type { CSSProperties } from "react";

export function CitySketch({
  src,
  label,
  className = "",
}: {
  src: string | null;
  label: string;
  className?: string;
}) {
  if (!src) return null;

  const style = {
    WebkitMaskImage: `url("${src}")`,
    maskImage: `url("${src}")`,
  } as CSSProperties;

  return (
    <span
      role="img"
      aria-label={label}
      style={style}
      className={`city-sketch ${className}`}
    />
  );
}

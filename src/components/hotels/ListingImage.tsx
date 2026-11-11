import * as React from "react";

type ListingImageProps = Omit<React.ComponentProps<"img">, "src"> & {
  /** URLs to try in order, e.g. [thumbnail, full photo]. Empty entries are ignored. */
  sources: Array<string | null | undefined>;
  /** Shown when none of the sources load. Defaults to nothing. */
  fallback?: React.ReactNode;
};

/**
 * An <img> for listing photos served from public Storage URLs. A public URL
 * always exists even when its file does not, so a missing photo is only found
 * out when the browser fails to load it. This moves on to the next source, and
 * finally to the fallback, instead of leaving a broken image.
 */
export function ListingImage({ sources, fallback = null, alt, ...imgProps }: ListingImageProps) {
  const urls = sources.filter((source): source is string => Boolean(source));
  const [index, setIndex] = React.useState(0);
  const ref = React.useRef<HTMLImageElement>(null);
  const src = urls[index];

  // Prerendered pages can fail to load an image before React attaches onError.
  React.useEffect(() => {
    const image = ref.current;
    if (image && image.complete && image.naturalWidth === 0) setIndex((value) => value + 1);
  }, [src]);

  if (!src) return <>{fallback}</>;

  return (
    <img
      {...imgProps}
      ref={ref}
      src={src}
      alt={alt}
      decoding="async"
      onError={() => setIndex((value) => value + 1)}
    />
  );
}

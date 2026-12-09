import type { CardImage } from "@/content/site";

/**
 * A card image. Photos use "cover" and fill the frame; finished compositions
 * (terminals, panels, board renders) use "contain" on the flat colour of their
 * own edges, so they never show a seam.
 */
export default function ImageVisual({
  image,
  className = "",
  priority = false,
}: {
  image: CardImage;
  className?: string;
  priority?: boolean;
}) {
  const cover = image.fit === "cover";
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ background: image.bg ?? "#1b1a18" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        className={`absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.025] ${cover ? "object-cover" : "object-contain"}`}
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      {image.credit && (
        <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] leading-none text-white/85 backdrop-blur">
          {image.credit}
        </span>
      )}
    </div>
  );
}

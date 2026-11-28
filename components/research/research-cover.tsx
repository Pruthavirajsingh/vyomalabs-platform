import Image from "next/image";

export const RESEARCH_ARTWORK = {
  agenda: {
    src: "/images/research/clouds-blue-horizon.webp",
    alt: "Soft blue clouds above a vivid blue horizon, rendered with a textured pattern.",
  },
  evaluation: {
    src: "/images/research/clouds-halftone-portrait.webp",
    alt: "Blue and white clouds rendered in a fine halftone pattern.",
  },
  documents: {
    src: "/images/research/clouds-halftone-wide.webp",
    alt: "A wide field of white clouds against a blue sky in a crisp dotted pattern.",
  },
};

export function ResearchCover({
  kind,
  sizes = "(max-width: 767px) calc(100vw - 2rem), (max-width: 1200px) calc(100vw - 3rem), 1152px",
  preload = false,
}: {
  kind: keyof typeof RESEARCH_ARTWORK;
  sizes?: string;
  preload?: boolean;
}) {
  const artwork = RESEARCH_ARTWORK[kind];
  return (
    <div className={`research-cover research-cover-${kind}`}>
      <Image
        src={artwork.src}
        alt={artwork.alt}
        fill
        sizes={sizes}
        preload={preload}
      />
    </div>
  );
}

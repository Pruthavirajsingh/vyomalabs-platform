import { useId, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** Static, code-drawn azulejo motifs inspired by the supplied tile-band brief. */
export default function TileBand({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  const patternId = `tile-band-${useId().replace(/:/g, "")}`;

  return (
    <div className={cn("tile-band", className)} style={style} aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <defs>
          <pattern id={patternId} width="192" height="48" patternUnits="userSpaceOnUse" patternTransform="scale(0.6666667)">
            <g fill="none" stroke="currentColor" strokeWidth="1.2">
              {[0, 48, 96, 144].map((x) => (
                <rect key={x} x={x + 2.5} y="2.5" width="43" height="43" rx="1" />
              ))}
              <path d="M24 8C12 8 12 24 24 24C36 24 36 8 24 8ZM24 40C12 40 12 24 24 24C36 24 36 40 24 40ZM8 24C8 12 24 12 24 24C24 36 8 36 8 24ZM40 24C40 12 24 12 24 24C24 36 40 36 40 24Z" />
              <path d="M72 7L89 24L72 41L55 24ZM72 13L83 24L72 35L61 24Z" />
              <path d="M99 24A21 21 0 0 0 120 3M99 32A29 29 0 0 0 128 3M120 45A21 21 0 0 1 141 24M112 45A29 29 0 0 1 141 16" />
              <path d="M168 8C152 8 152 24 168 24C184 24 184 40 168 40M168 24C168 14 180 12 182 14C182 22 175 25 168 24ZM168 24C168 34 156 36 154 34C154 26 161 23 168 24Z" />
            </g>
            <g fill="currentColor">
              <circle cx="24" cy="24" r="2.5" />
              <circle cx="72" cy="24" r="3" />
              <circle cx="120" cy="24" r="2" />
              <circle cx="168" cy="24" r="2" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

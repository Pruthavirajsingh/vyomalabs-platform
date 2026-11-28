import { useId, type SVGProps } from "react";
import { cn } from "@/lib/utils";

export type VyomaProductIconName =
  | "chat"
  | "documents"
  | "code"
  | "voice"
  | "scraper"
  | "sentinel"
  | "predict"
  | "indic-lm"
  | "geo";

/** Original rounded product marks with depth inside each silhouette. */
export function VyomaProductIcon({
  name,
  size = 24,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { name: VyomaProductIconName; size?: number }) {
  const id = useId().replace(/:/g, "");
  const body = `url(#${id}-body)`;
  const light = `url(#${id}-light)`;
  const silhouettes = {
    chat: "M12 5h16a9 9 0 0 1 9 9v9a9 9 0 0 1-9 9H17l-6.2 4.1c-1.2.8-2.8 0-2.8-1.4v-3.6A9 9 0 0 1 3 23v-9a9 9 0 0 1 9-9Z",
    documents:
      "M12 3h11l10 10v18a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6Z",
    code: "M11 6h18a8 8 0 0 1 8 8v13a8 8 0 0 1-8 8H11a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8Z",
    voice: "M20 2a7 7 0 0 1 7 7v12a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7Z",
    scraper: "M20 3a17 17 0 1 1 0 34 17 17 0 0 1 0-34Z",
    sentinel:
      "M20 3c4 3 9 4 14 5v12c0 8-8 14-14 17C14 34 6 28 6 20V8c5-1 10-2 14-5Z",
    predict:
      "M9 4h22a6 6 0 0 1 6 6v21a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6Z",
    "indic-lm":
      "M20 3c3 0 5 2 6 5 4-1 8 2 8 6 4 3 4 9 0 12 0 5-4 8-9 7-2 5-8 5-10 0-5 1-9-2-9-7-4-3-4-9 0-12 0-4 4-7 8-6 1-3 3-5 6-5Z",
    geo: "m6 8 9-4 10 4 8-4c2-1 4 0 4 3v23c0 2-1 3-3 4l-9 3-10-4-9 4c-2 1-3-1-3-3V12c0-2 1-3 3-4Z",
  };
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("vyoma-product-icon", className)}
      data-product={name}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <linearGradient
          id={`${id}-body`}
          x1="9"
          y1="4"
          x2="29"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--product-accent, #8ccfff)" />
          <stop offset="0.65" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
        <radialGradient
          id={`${id}-light`}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(12 8) rotate(55) scale(29 25)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" stopOpacity="0.58" />
          <stop offset="0.65" stopColor="white" stopOpacity="0.04" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      {name === "voice" && (
        <path
          d="M9 20v2a11 11 0 0 0 22 0v-2M20 33v4m-6 0h12"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      )}
      <path d={silhouettes[name]} fill={body} />
      <path d={silhouettes[name]} fill={light} />
      {name === "scraper" && (
        <>
          <ellipse
            cx="20"
            cy="20"
            rx="7"
            ry="15"
            stroke="white"
            strokeOpacity=".7"
            strokeWidth="1.6"
          />
          <path
            d="M5 15h30M5 25h30"
            stroke="white"
            strokeOpacity=".7"
            strokeWidth="1.6"
          />
        </>
      )}
      {name === "sentinel" && (
        <path
          d="m13 20 5 5 10-11"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {name === "predict" && (
        <>
          <path
            d="M11 29V23m8 6V19m8 10V13"
            stroke="white"
            strokeOpacity=".88"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="m10 16 8-5 6 2 6-6"
            stroke="white"
            strokeOpacity=".7"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {name === "indic-lm" && (
        <>
          <path
            d="M20 12v16m-8-11 8-5 8 5m-16 8 8 3 8-3"
            stroke="white"
            strokeOpacity=".7"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [20, 12],
            [12, 17],
            [28, 17],
            [12, 25],
            [20, 28],
            [28, 25],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" fill="white" />
          ))}
        </>
      )}
      {name === "geo" && (
        <>
          <path
            d="M15 5v27m10-23v27"
            stroke="white"
            strokeOpacity=".45"
            strokeWidth="1.6"
          />
          <path
            d="M20 11a6 6 0 0 1 6 6c0 4-6 10-6 10s-6-6-6-10a6 6 0 0 1 6-6Z"
            fill="white"
            fillOpacity=".95"
          />
          <circle cx="20" cy="17" r="2.3" fill="currentColor" />
        </>
      )}
      {name === "chat" && (
        <path
          d="M12 16h16M12 23h10"
          stroke="var(--product-detail, white)"
          strokeOpacity="0.93"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      {name === "documents" && (
        <>
          <path d="M23 3v6a4 4 0 0 0 4 4h6Z" fill="white" fillOpacity="0.65" />
          <path
            d="M13 21h13M13 27h9"
            stroke="var(--product-detail, white)"
            strokeOpacity="0.93"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </>
      )}
      {name === "code" && (
        <>
          <path
            d="M4 16h32"
            stroke="var(--product-detail, white)"
            strokeOpacity="0.22"
          />
          <circle cx="10" cy="11.5" r="1.4" fill="white" fillOpacity="0.9" />
          <circle cx="15" cy="11.5" r="1.4" fill="white" fillOpacity="0.55" />
          <path
            d="m13 21-4 4 4 4m14-8 4 4-4 4m-5-10-4 12"
            stroke="var(--product-detail, white)"
            strokeOpacity="0.95"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {name === "voice" && (
        <path
          d="M17 10v6"
          stroke="var(--product-detail, white)"
          strokeOpacity="0.72"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

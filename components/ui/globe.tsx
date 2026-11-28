"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTheme } from "next-themes";
import createGlobe, { type COBEOptions } from "cobe";
import { useMotionValue, useSpring } from "motion/react";

import { cn } from "@/lib/utils";

const MOVEMENT_DAMPING = 1400;

// Soft ice blue (previous look | not brand-purple)
const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: [0.82, 0.87, 1],
  markerColor: [0.35, 0.45, 0.95],
  glowColor: [0.82, 0.87, 1],

  markers: [
    { location: [28.6139, 77.209], size: 0.12 }, // Delhi
    { location: [19.076, 72.8777], size: 0.1 }, // Mumbai
    { location: [12.9716, 77.5946], size: 0.09 }, // Bangalore
    { location: [13.0827, 80.2707], size: 0.07 }, // Chennai
    { location: [22.5726, 88.3639], size: 0.07 }, // Kolkata
    { location: [17.385, 78.4867], size: 0.07 }, // Hyderabad
    { location: [40.7128, -74.006], size: 0.08 },
    { location: [51.5074, -0.1278], size: 0.07 },
    { location: [35.6762, 139.6503], size: 0.07 },
    { location: [1.3521, 103.8198], size: 0.06 },
    { location: [-33.8688, 151.2093], size: 0.06 },
    { location: [37.7749, -122.4194], size: 0.07 },
  ],
};

export function Globe({
  className,
  config = GLOBE_CONFIG,
}: {
  className?: string;
  config?: COBEOptions;
}) {
  const { resolvedTheme } = useTheme();
  const themedConfig = useMemo<COBEOptions>(
    () =>
      resolvedTheme === "dark"
        ? {
            ...config,
            dark: 1,
            baseColor: [0.3, 0.42, 0.66],
            glowColor: [0.06, 0.1, 0.18],
            markerColor: [0.38, 0.63, 1],
            mapBrightness: 4,
          }
        : config,
    [config, resolvedTheme],
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phiRef = useRef(0);
  const widthRef = useRef(0);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const globeRef = useRef<ReturnType<typeof createGlobe> | null>(null);

  const r = useMotionValue(0);
  const rs = useSpring(r, { mass: 1, damping: 30, stiffness: 100 });

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "default";
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta;
      r.set(r.get() + delta / MOVEMENT_DAMPING);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onResize = () => {
      widthRef.current = canvas.offsetWidth;
    };

    const startGlobe = () => {
      if (!canvas || globeRef.current || widthRef.current === 0) return;

      globeRef.current = createGlobe(canvas, {
        ...themedConfig,
        width: widthRef.current * 2,
        height: widthRef.current * 2,
        onRender: (state) => {
          if (!pointerInteracting.current) phiRef.current += 0.005;
          state.phi = phiRef.current + rs.get();
          state.width = widthRef.current * 2;
          state.height = widthRef.current * 2;
        },
      });

      requestAnimationFrame(() => {
        canvas.style.opacity = "1";
      });
    };

    window.addEventListener("resize", onResize);
    onResize();

    let ro: ResizeObserver | null = null;
    if (widthRef.current === 0) {
      ro = new ResizeObserver(() => {
        onResize();
        if (widthRef.current > 0) {
          startGlobe();
          ro?.disconnect();
          ro = null;
        }
      });
      ro.observe(canvas);
    } else {
      startGlobe();
    }

    return () => {
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
      if (globeRef.current) {
        globeRef.current.destroy();
        globeRef.current = null;
      }
    };
  }, [rs, themedConfig]);

  return (
    <div
      className={cn(
        "relative mx-auto aspect-square w-full max-w-[600px]",
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        className="size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]"
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX;
          updatePointerInteraction(e.clientX);
        }}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  );
}

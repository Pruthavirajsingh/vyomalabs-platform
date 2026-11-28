"use client";

import { useEffect, useRef } from "react";

/** Canvas recreation of the supplied hexdump preset, using the owner's artwork.
 * Only the configured mode/effects are implemented; this is not an ASCII editor. */
export function WelcomeAsciiArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const photo = new window.Image();
    const sample = document.createElement("canvas");
    const source = sample.getContext("2d", { willReadFrequently: true });
    const layer = document.createElement("canvas");
    const ink = layer.getContext("2d");
    if (!source || !ink) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cells: {
      x: number;
      y: number;
      r: number;
      g: number;
      b: number;
      luminance: number;
      edge: number;
    }[] = [];
    let frame = 0,
      last = 0,
      visible = false,
      disposed = false;
    let width = 0,
      height = 0;
    const hash = (n: number) => {
      const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return v - Math.floor(v);
    };
    function prepare() {
      if (!photo.naturalWidth || !canvas || !source || !context || !ink) return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      width = Math.round(bounds.width);
      height = Math.round(bounds.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      sample.width = layer.width = width;
      sample.height = layer.height = height;
      const scale = Math.max(width / photo.width, height / photo.height);
      source.drawImage(
        photo,
        (width - photo.width * scale) / 2,
        (height - photo.height * scale) / 2,
        photo.width * scale,
        photo.height * scale,
      );
      const pixels = source.getImageData(0, 0, width, height).data;
      cells = [];
      for (let y = 0; y < height; y += 14)
        for (let x = 0; x < width; x += 14) {
          let r = 0,
            g = 0,
            b = 0,
            count = 0;
          for (let py = y; py < Math.min(y + 14, height); py++)
            for (let px = x; px < Math.min(x + 14, width); px++) {
              const at = (py * width + px) * 4;
              r += pixels[at];
              g += pixels[at + 1];
              b += pixels[at + 2];
              count++;
            }
          r /= count;
          g /= count;
          b /= count;
          cells.push({
            x,
            y,
            r,
            g,
            b,
            luminance: (r * 0.2126 + g * 0.7152 + b * 0.0722) / 255,
            edge: 0,
          });
        }
      const columns = Math.ceil(width / 14);
      cells.forEach((cell, i) => {
        cell.edge =
          Math.abs(
            cell.luminance - (cells[i - 1]?.luminance ?? cell.luminance),
          ) +
          Math.abs(
            cell.luminance - (cells[i - columns]?.luminance ?? cell.luminance),
          );
      });
      draw(0);
    }
    function draw(time: number) {
      if (!context || !ink || !width) return;
      const tick = reduced.matches ? 0 : Math.floor(time / 110);
      ink.clearRect(0, 0, width, height);
      ink.textAlign = "center";
      ink.textBaseline = "middle";
      cells.forEach((cell, i) => {
        if (hash(i) > 0.96) return;
        const flicker =
          1 - (hash(i + tick * 0.13) > 0.86 ? 0.6 * hash(i + tick) : 0);
        const adjust = (value: number, tint: number) => {
          const contrasted = Math.max(
            0,
            Math.min(255, (value - 128) * 1.15 + 128),
          );
          const overlaid =
            contrasted < 128
              ? (2 * contrasted * tint) / 255
              : 255 - (2 * (255 - contrasted) * (255 - tint)) / 255;
          return Math.round(contrasted * 0.55 + overlaid * 0.45);
        };
        const r = adjust(cell.r, 0),
          g = adjust(cell.g, 255),
          b = adjust(cell.b, 102);
        ink.fillStyle = `rgba(${r},${g},${b},${Math.min(1, 0.55 + cell.luminance * 0.45 + cell.edge * 0.4) * flicker})`;
        ink.font = `${9 + cell.luminance * 4 + cell.edge * 0.4}px monospace`;
        const digit = Math.floor(hash(i + tick * 0.025) * 16)
          .toString(16)
          .toUpperCase();
        ink.fillText(digit, cell.x + 7, cell.y + 7);
      });
      context.globalCompositeOperation = "source-over";
      context.globalAlpha = 1;
      context.fillStyle = "#070d13";
      context.fillRect(0, 0, width, height);
      // Bloom 60, chromatic split 40, then the sharp glyph layer.
      context.globalAlpha = 0.3;
      context.filter = "blur(4px)";
      context.drawImage(layer, 0, 0);
      context.filter = "none";
      context.globalCompositeOperation = "screen";
      context.globalAlpha = 0.16;
      context.drawImage(layer, -1.2, 0);
      context.drawImage(layer, 1.2, 0);
      context.globalCompositeOperation = "source-over";
      context.globalAlpha = 1;
      context.drawImage(layer, 0, 0);
      // Sparse horizontal displacement: glitch intensity 20.
      if (!reduced.matches && tick % 19 === 0) {
        const y = Math.floor(hash(tick) * (height - 5));
        context.globalAlpha = 0.2;
        context.drawImage(layer, 0, y, width, 4, 4, y, width, 4);
        context.globalAlpha = 1;
      }
      context.fillStyle = "rgba(0,0,0,.14)";
      for (let y = 0; y < height; y += 3) context.fillRect(0, y, width, 1);
      for (let i = 0; i < (width * height) / 180; i++) {
        context.fillStyle = `rgba(220,255,240,${hash(i + tick) * 0.08})`;
        context.fillRect(
          hash(i * 3 + tick) * width,
          hash(i * 7 + tick) * height,
          1,
          1,
        );
      }
      const vignette = context.createRadialGradient(
        width / 2,
        height / 2,
        width * 0.15,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.7,
      );
      vignette.addColorStop(0, "transparent");
      vignette.addColorStop(1, "rgba(0,0,0,.38)");
      context.fillStyle = vignette;
      context.fillRect(0, 0, width, height);
      canvas!.dataset.ready = "true";
    }
    function animate(time: number) {
      frame = 0;
      if (disposed || !visible || reduced.matches || document.hidden) return;
      if (time - last >= 1000 / 12) {
        draw(time);
        last = time;
      }
      frame = requestAnimationFrame(animate);
    }
    function resume() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (visible && !document.hidden && !reduced.matches)
        frame = requestAnimationFrame(animate);
      else if (visible) draw(0);
    }
    const resize = new ResizeObserver(prepare);
    resize.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) prepare();
      resume();
    });
    intersection.observe(canvas);
    reduced.addEventListener("change", resume);
    document.addEventListener("visibilitychange", resume);
    photo.onload = () => {
      if (!disposed) {
        prepare();
        resume();
      }
    };
    photo.src = "/images/workspace-welcome.webp";
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      reduced.removeEventListener("change", resume);
      document.removeEventListener("visibilitychange", resume);
      photo.onload = null;
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="workspace-welcome-ascii"
      role="img"
      aria-label="Vyoma floral artwork rendered in softly flickering hexadecimal characters"
    />
  );
}

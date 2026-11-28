"use client";
import { useRef, useState } from "react";
import { Download } from "lucide-react";
import type { Study } from "@/lib/predict/types";
import {
  pdfFileName,
  type TeardownSummary,
} from "@/lib/predict/teardown-types";

/** Re-encode only the packaging asset; charts/text are rendered as PDF vectors. */
async function packagingForPdf(source: string) {
  const response = await fetch(source, {
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!response.ok)
    throw new Error(
      "The packaging image is unavailable. Reopen the study before exporting.",
    );
  const bitmap = await createImageBitmap(await response.blob());
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d");
    if (!context)
      throw new Error("Your browser could not prepare the packaging image.");
    context.drawImage(bitmap, 0, 0);
    return canvas.toDataURL("image/png");
  } finally {
    bitmap.close();
  }
}

export function ExportTeardownButton({
  study,
  conceptId,
  suppliedSummary,
}: {
  study: Study;
  conceptId: string;
  suppliedSummary?: TeardownSummary;
}) {
  const [busy, setBusy] = useState(false),
    [status, setStatus] = useState(""),
    [error, setError] = useState("");
  const lock = useRef(false),
    cache = useRef(new Map<string, TeardownSummary>());
  async function exportPdf() {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    setStatus("Preparing executive summary…");
    try {
      const key = `${study.id}:${conceptId}:${study.result?.generatedAt}`;
      let summary = suppliedSummary || cache.current.get(key);
      if (!summary) {
        for (let attempt = 0; attempt < 65; attempt++) {
          const response = await fetch("/api/generate-teardown-summary", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ studyId: study.id, conceptId }),
          });
          const data = await response.json();
          if (!response.ok)
            throw new Error(data.error || "Could not prepare the summary.");
          if (response.status === 202) {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            continue;
          }
          summary = data.summary;
          break;
        }
        if (!summary)
          throw new Error(
            "The summary is still being prepared. Try exporting again shortly.",
          );
        cache.current.set(key, summary);
      }
      setStatus("Rendering your one-page PDF…");
      const concept = study.input.concepts.find((c) => c.id === conceptId);
      if (!concept) throw new Error("Choose a concept first.");
      const [{ pdf }, { TeardownPdfDocument }, packagingPng] =
        await Promise.all([
          import("@react-pdf/renderer"),
          import("@/components/TeardownPdfDocument"),
          concept.image
            ? packagingForPdf(concept.image)
            : Promise.resolve(undefined),
        ]);
      const blob = await pdf(
        TeardownPdfDocument({
          study,
          conceptId,
          summary,
          packagingPng,
        }),
      ).toBlob();
      const url = URL.createObjectURL(blob),
        link = document.createElement("a");
      link.href = url;
      link.download = pdfFileName(concept.name);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setStatus("Your one-page PDF has downloaded.");
    } catch (issue) {
      setError(
        issue instanceof Error
          ? issue.message
          : "The PDF could not be generated. Please try again.",
      );
      setStatus("");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <div className="predict-pdf-export">
      <button
        type="button"
        className="workspace-primary"
        onClick={() => void exportPdf()}
        disabled={busy}
      >
        <Download size={15} />
        {busy ? "Preparing PDF…" : "Export Teardown PDF"}
      </button>
      {busy && <span role="status">{status}</span>}
      {!busy && status && (
        <span role="status" className="sr-only">
          {status}
        </span>
      )}
      {error && <span role="alert">{error}</span>}
    </div>
  );
}

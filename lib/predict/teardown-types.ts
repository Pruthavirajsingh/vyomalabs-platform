import type { Study, Reaction } from "./types";
export type TeardownQuote = {
  responseId: string;
  text: string;
  name: string;
  city: string;
  age: number;
  nccs: string;
  tier: string;
  excerpt: boolean;
};
export type TeardownSummary = {
  headline_verdict: string;
  top_drivers: string[];
  top_objections: string[];
  verbatim_quotes: TeardownQuote[];
  actionable_recommendation: string;
  source: "demo" | "model";
  model: string;
  generatedAt: number;
  version: string;
};
export function excerpt(text: string, limit = 140) {
  const clean = text.trim();
  if ([...clean].length <= limit) return { text: clean, excerpt: false };
  const part = [...clean].slice(0, limit).join("");
  const split = part.lastIndexOf(" ");
  return {
    text: (split > limit * 0.65 ? part.slice(0, split) : part) + "…",
    excerpt: true,
  };
}
export function reportQuotes(
  rows: Reaction[],
  ids?: string[],
): TeardownQuote[] {
  const chosen = ids
    ?.map((id) => rows.find((r) => r.id === id))
    .filter((r): r is Reaction => !!r);
  const sorted = [...rows].sort(
    (a, b) =>
      a.probabilities.reduce((s, p, i) => s + p * i, 0) -
      b.probabilities.reduce((s, p, i) => s + p * i, 0),
  );
  const candidates =
    chosen?.length === 3 && new Set(ids).size === 3
      ? chosen
      : [
          sorted[0],
          sorted[Math.floor(sorted.length / 2)],
          sorted[sorted.length - 1],
        ];
  return [...new Map(candidates.filter(Boolean).map((r) => [r.id, r])).values()]
    .slice(0, 3)
    .map((r) => ({
      responseId: r.id,
      ...excerpt(r.text),
      name: r.persona.name,
      city: r.persona.city,
      age: r.persona.age,
      nccs: r.persona.nccs,
      tier: r.persona.tier,
    }));
}
export function teardownContext(study: Study, conceptId: string) {
  const concept = study.input.concepts.find((c) => c.id === conceptId),
    summary = study.result?.concepts.find((c) => c.conceptId === conceptId);
  if (study.status !== "completed" || !study.result || !concept || !summary)
    throw new Error("Choose a completed study and one of its concepts.");
  const rows = study.result.reactions.filter((r) => r.conceptId === conceptId);
  if (rows.length < 3)
    throw new Error("This report needs at least three recorded reactions.");
  const themes = (kind: "drivers" | "objections") => {
    const counts = new Map<string, number>();
    rows.forEach((row) =>
      row[kind].forEach((theme) =>
        counts.set(theme, (counts.get(theme) || 0) + 1),
      ),
    );
    return [...counts]
      .sort((a, b) => b[1] - a[1])
      .map(([theme, count]) => ({ theme, count }));
  };
  return {
    concept,
    summary,
    rows,
    drivers: themes("drivers"),
    objections: themes("objections"),
  };
}
export function pdfFileName(productName: string) {
  const safe =
    productName
      .normalize("NFKC")
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "")
      .replace(/\s+/g, "_")
      .replace(/^[.\s]+|[.\s]+$/g, "")
      .slice(0, 90) || "Product";
  return `${safe}_VyomaPredict_Teardown.pdf`;
}

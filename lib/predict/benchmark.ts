import type { Benchmark, Study } from "./types";
import { validateBenchmarks } from "./validation";
import { benchmarkReport } from "./math";
export function parseBenchmark(text: string, ids: string[]): Benchmark[] {
  if (text.trim().startsWith("["))
    return validateBenchmarks(JSON.parse(text), ids);
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  const header = lines
    .shift()
    ?.replace(/^\uFEFF/, "")
    .trim()
    .toLowerCase();
  if (header !== "concept_id,rating")
    throw new Error(
      "Use a JSON array or CSV with the header concept_id,rating.",
    );
  const grouped = new Map<string, number[]>();
  for (const line of lines) {
    const [id, rating, ...rest] = line
      .split(",")
      .map((v) => v.trim().replace(/^"|"$/g, ""));
    if (rest.length)
      throw new Error("CSV must contain only concept_id and rating.");
    grouped.set(id, [...(grouped.get(id) || []), Number(rating)]);
  }
  return validateBenchmarks(
    [...grouped].map(([conceptId, ratings]) => ({ conceptId, ratings })),
    ids,
  );
}
export function calibrate(study: Study, rows: Benchmark[], trainIds: string[]) {
  if (!study.result) throw new Error("Run a study first.");
  const training = rows.filter((r) => trainIds.includes(r.conceptId)),
    holdout = rows.filter((r) => !trainIds.includes(r.conceptId));
  if (!training.length || !holdout.length)
    throw new Error(
      "Choose at least one training concept and leave at least one concept held out.",
    );
  let best = study.input.temperature,
    score = -Infinity;
  const low = study.input.mapping === "paper" ? 0.1 : 0.01,
    high = study.input.mapping === "paper" ? 5 : 0.5;
  for (let i = 0; i <= 60; i++) {
    const t = low * (high / low) ** (i / 60),
      report = benchmarkReport(study.result, training, study.input, t);
    if (report.meanKS > score) {
      score = report.meanKS;
      best = t;
    }
  }
  return {
    temperature: best,
    training: benchmarkReport(study.result, training, study.input, best),
    heldOut: benchmarkReport(study.result, holdout, study.input, best),
  };
}

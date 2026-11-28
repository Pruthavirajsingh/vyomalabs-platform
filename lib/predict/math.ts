import type {
  Five,
  Reaction,
  ConceptResult,
  Benchmark,
  StudyInput,
  Result,
} from "./types";

export function cosine(a: number[], b: number[]): number {
  if (
    !a.length ||
    a.length !== b.length ||
    [...a, ...b].some((v) => !Number.isFinite(v))
  )
    throw new Error("Invalid embedding vectors.");
  let dot = 0,
    aa = 0,
    bb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    aa += a[i] ** 2;
    bb += b[i] ** 2;
  }
  if (!aa || !bb) throw new Error("Zero-length embedding.");
  return Math.max(-1, Math.min(1, dot / Math.sqrt(aa * bb)));
}
export function probabilities(
  scores: number[],
  method: "paper" | "softmax",
  temperature: number,
): Five {
  if (
    scores.length !== 5 ||
    scores.some((v) => !Number.isFinite(v)) ||
    !Number.isFinite(temperature) ||
    temperature <= 0
  )
    throw new Error("Invalid SSR parameters.");
  const minimum = Math.min(...scores),
    maximum = Math.max(...scores);
  if (maximum - minimum < 1e-12) return [0.2, 0.2, 0.2, 0.2, 0.2];
  const logs =
    method === "softmax"
      ? scores.map((v) => (v - maximum) / temperature)
      : scores.map((v) =>
          v > minimum ? Math.log(v - minimum) / temperature : -Infinity,
        );
  const peak = Math.max(...logs),
    weights = logs.map((v) => Math.exp(v - peak));
  const total = weights.reduce((a, b) => a + b, 0);
  return weights.map((v) => v / total) as Five;
}
export function aggregate(reactions: Pick<Reaction, "probabilities">[]): {
  distribution: Five;
  mean: number;
  topTwo: number;
} {
  if (!reactions.length) throw new Error("No responses to aggregate.");
  const distribution = [0, 0, 0, 0, 0] as Five;
  for (const response of reactions)
    response.probabilities.forEach((p, i) => {
      distribution[i] += p / reactions.length;
    });
  return {
    distribution,
    mean: distribution.reduce((sum, p, i) => sum + p * (i + 1), 0),
    topTwo: (distribution[3] + distribution[4]) * 100,
  };
}
export function summarize(
  reactions: Reaction[],
  ids: string[],
): ConceptResult[] {
  return ids.map((conceptId) => {
    const rows = reactions.filter((r) => r.conceptId === conceptId);
    return { conceptId, count: rows.length, ...aggregate(rows) };
  });
}
export function ksSimilarity(human: number[], synthetic: Five): number {
  if (
    !human.length ||
    human.some((v) => !Number.isInteger(v) || v < 1 || v > 5)
  )
    throw new Error("Human ratings must be integers from 1 to 5.");
  let realCDF = 0,
    syntheticCDF = 0,
    distance = 0;
  for (let i = 0; i < 5; i++) {
    realCDF += human.filter((v) => v === i + 1).length / human.length;
    syntheticCDF += synthetic[i];
    distance = Math.max(distance, Math.abs(realCDF - syntheticCDF));
  }
  return 1 - distance;
}
export function pearson(a: number[], b: number[]): number | null {
  if (a.length !== b.length || a.length < 3) return null;
  const ma = a.reduce((s, v) => s + v, 0) / a.length,
    mb = b.reduce((s, v) => s + v, 0) / b.length;
  let xy = 0,
    xx = 0,
    yy = 0;
  a.forEach((v, i) => {
    xy += (v - ma) * (b[i] - mb);
    xx += (v - ma) ** 2;
    yy += (b[i] - mb) ** 2;
  });
  return xx > 1e-12 && yy > 1e-12 ? xy / Math.sqrt(xx * yy) : null;
}
export function benchmarkReport(
  result: Result,
  benchmark: Benchmark[],
  input: StudyInput,
  temperature = input.temperature,
) {
  const rows = benchmark.map((row) => {
    const reactions = result.reactions
      .filter((r) => r.conceptId === row.conceptId)
      .map((r) => ({
        probabilities: probabilities(
          r.similarities,
          input.mapping,
          temperature,
        ),
      }));
    if (!reactions.length) throw new Error("Unknown concept in benchmark.");
    const summary = aggregate(reactions);
    return {
      conceptId: row.conceptId,
      humanN: row.ratings.length,
      humanMean: row.ratings.reduce((a, b) => a + b, 0) / row.ratings.length,
      syntheticMean: summary.mean,
      ks: ksSimilarity(row.ratings, summary.distribution),
    };
  });
  return {
    rows,
    meanKS: rows.reduce((s, r) => s + r.ks, 0) / rows.length,
    correlation: pearson(
      rows.map((r) => r.humanMean),
      rows.map((r) => r.syntheticMean),
    ),
  };
}

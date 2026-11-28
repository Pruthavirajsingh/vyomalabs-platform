import { cosine } from "./math";
import type { Reaction, Result } from "./types";

/** Small deterministic spherical clustering; no additional model call or invented quotes. */
export function clusterReactions(
  rows: Reaction[],
  vectors: Map<string, number[]>,
  mode: "demo" | "live",
): NonNullable<Result["clusters"]> {
  const groups: NonNullable<Result["clusters"]> = [];
  for (const conceptId of new Set(rows.map((r) => r.conceptId))) {
    const responses = rows.filter((r) => r.conceptId === conceptId),
      points = responses.map((r) => vectors.get(r.id) || r.probabilities);
    if (!points.length) continue;
    const k = Math.min(3, points.length),
      centres: number[][] = [[...points[0]]];
    while (centres.length < k) {
      let farthest = 0,
        leastSimilarity = Infinity;
      points.forEach((point, i) => {
        const nearest = Math.max(...centres.map((c) => cosine(point, c)));
        if (nearest < leastSimilarity) {
          leastSimilarity = nearest;
          farthest = i;
        }
      });
      centres.push([...points[farthest]]);
    }
    let assignments: number[] = [];
    for (let iteration = 0; iteration < 8; iteration++) {
      assignments = points.map((p) => {
        let best = 0,
          score = -Infinity;
        centres.forEach((c, i) => {
          const value = cosine(p, c);
          if (value > score) {
            score = value;
            best = i;
          }
        });
        return best;
      });
      centres.forEach((_, group) => {
        const members = points.filter((__, i) => assignments[i] === group);
        if (!members.length) return;
        const mean = points[0].map(
          (__, d) => members.reduce((sum, p) => sum + p[d], 0) / members.length,
        );
        const norm = Math.sqrt(mean.reduce((sum, v) => sum + v * v, 0));
        if (norm > 1e-10) centres[group] = mean.map((v) => v / norm);
      });
    }
    centres.forEach((centre, index) => {
      const members = responses.filter((_, i) => assignments[i] === index);
      if (!members.length) return;
      const counts = new Map<string, number>();
      members.forEach((r) =>
        new Set([...r.drivers, ...r.objections]).forEach((theme) =>
          counts.set(theme, (counts.get(theme) || 0) + 1),
        ),
      );
      const themes = [...counts]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 2)
        .map(([label]) => label);
      const examples = members
        .map((r) => ({
          id: r.id,
          similarity: cosine(vectors.get(r.id) || r.probabilities, centre),
        }))
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, 2)
        .map((r) => r.id);
      groups.push({
        id: `${conceptId}-group-${index + 1}`,
        conceptId,
        label: themes.join(" / ") || "Mixed response themes",
        size: members.length,
        exampleIds: examples,
        method:
          mode === "live"
            ? "embedding cosine k-means"
            : "demo probability grouping",
      });
    });
  }
  return groups;
}

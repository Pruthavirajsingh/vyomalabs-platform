import {
  ANCHORS,
  CATEGORIES,
  CHANNELS,
  LANGUAGES,
  type StudyInput,
  type Benchmark,
} from "./types";
import { eligiblePersonas } from "./personas";
const text = (
  v: unknown,
  max: number,
  name: string,
  required = true,
): string => {
  if (typeof v !== "string" || v.length > max || (required && !v.trim()))
    throw new Error(`Check ${name}.`);
  return v.trim();
};
export function validateStudy(value: unknown): StudyInput {
  if (!value || typeof value !== "object")
    throw new Error("A study is required.");
  const v = value as Record<string, unknown>;
  const name = text(v.name, 100, "study name");
  if (v.language !== undefined && !LANGUAGES.includes(v.language as never)) throw new Error('Choose a supported reaction language.');
  if (
    !CATEGORIES.includes(v.category as never) ||
    !CHANNELS.includes(v.channel as never)
  )
    throw new Error("Choose a category and channel.");
  if (
    !Array.isArray(v.concepts) ||
    v.concepts.length < 1 ||
    v.concepts.length > 3
  )
    throw new Error("Add one to three concepts.");
  const concepts = v.concepts.map((c: Record<string, unknown>, index) => {
    if (!c || typeof c !== "object") throw new Error("Invalid concept.");
    const price = Number(c.price),
      packSize = Number(c.packSize);
    if (
      !Number.isFinite(price) ||
      price <= 0 ||
      price > 1_000_000 ||
      !Number.isFinite(packSize) ||
      packSize <= 0 ||
      packSize > 100_000 ||
      !["g", "ml", "units"].includes(c.unit as string)
    )
      throw new Error("Enter a valid price and pack size.");
    const id = text(c.id, 40, "concept identifier");
    if (!/^[a-zA-Z0-9_-]+$/.test(id))
      throw new Error("Invalid concept identifier.");
    const image = c.image ? text(c.image, 100, "packaging image") : undefined;
    if (image && !/^\/api\/predict\/images\/[a-f0-9-]{36}$/.test(image))
      throw new Error("Upload packaging through this study builder.");
    return {
      id,
      name: text(c.name, 100, `concept ${index + 1} name`),
      price,
      packSize,
      unit: c.unit as "g" | "ml" | "units",
      description: text(c.description, 4000, "concept description"),
      ...(image ? { image } : {}),
    };
  });
  if (new Set(concepts.map((c) => c.id)).size !== concepts.length)
    throw new Error("Concept identifiers must be unique.");
  const tiers = Array.isArray(v.tiers)
    ? (v.tiers.filter((t) =>
        ["Tier 1", "Tier 2", "Tier 3"].includes(t),
      ) as string[])
    : [];
  const nccs = Array.isArray(v.nccs)
    ? (v.nccs.filter((n) => ["A", "B", "C", "D", "E"].includes(n)) as string[])
    : [];
  if (
    !tiers.length ||
    !nccs.length ||
    !["all", "18-27", "28-39", "40+"].includes(v.age as string)
  )
    throw new Error("Choose your panel filters.");
  const sampleSize = Number(v.sampleSize),
    temperature = Number(v.temperature);
  if (!Number.isInteger(sampleSize) || sampleSize < 5 || sampleSize > 300)
    throw new Error("Choose 5 to 300 responses per concept.");
  if (
    !["paper", "softmax"].includes(v.mapping as string) ||
    !["demo", "live"].includes(v.mode as string) ||
    !Number.isFinite(temperature) ||
    temperature < 0.01 ||
    temperature > 5
  )
    throw new Error("Check the run and mapping settings.");
  if (
    v.anchors !== undefined &&
    (!Array.isArray(v.anchors) || v.anchors.length !== 5)
  )
    throw new Error("Provide exactly five anchor statements.");
  const anchors =
    Array.isArray(v.anchors) && v.anchors.length === 5
      ? v.anchors.map((a, i) => text(a, 500, `anchor ${i + 1}`))
      : [...ANCHORS];
  const input: StudyInput = {
    language: LANGUAGES.includes(v.language as never)
      ? (v.language as StudyInput["language"])
      : "English",
    name,
    category: v.category as StudyInput["category"],
    channel: v.channel as StudyInput["channel"],
    concepts,
    tiers: [...new Set(tiers)],
    nccs: [...new Set(nccs)],
    age: v.age as StudyInput["age"],
    sampleSize,
    temperature,
    mapping: v.mapping as StudyInput["mapping"],
    mode: v.mode as StudyInput["mode"],
    anchors,
  };
  if (!eligiblePersonas(input).length)
    throw new Error("No seed profiles match this panel. Broaden the filters.");
  return input;
}
export function validateBenchmarks(value: unknown, ids: string[]): Benchmark[] {
  if (!Array.isArray(value) || !value.length || value.length > ids.length)
    throw new Error("Upload a JSON array of conceptId and ratings records.");
  const rows = value.map((v) => {
    if (
      !v ||
      !ids.includes(v.conceptId) ||
      !Array.isArray(v.ratings) ||
      !v.ratings.length ||
      v.ratings.length > 10_000 ||
      v.ratings.some(
        (r: unknown) => !Number.isInteger(r) || Number(r) < 1 || Number(r) > 5,
      )
    )
      throw new Error(
        "Each known concept needs integer human ratings from 1 to 5.",
      );
    return { conceptId: v.conceptId as string, ratings: v.ratings as number[] };
  });
  if (new Set(rows.map((r) => r.conceptId)).size !== rows.length)
    throw new Error("Duplicate benchmark concept.");
  return rows;
}

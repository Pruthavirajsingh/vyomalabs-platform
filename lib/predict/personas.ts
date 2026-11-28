import seeds from "@/backend/data/indian_personas.json";
import type { Persona, StudyInput } from "./types";
export const PERSONAS: Persona[] = seeds;
export function eligiblePersonas(
  input: Pick<StudyInput, "tiers" | "nccs" | "age">,
): Persona[] {
  return PERSONAS.filter(
    (p) =>
      input.tiers.includes(p.tier) &&
      input.nccs.includes(p.nccs[0]) &&
      (input.age === "all" ||
        (input.age === "18-27" && p.age <= 27) ||
        (input.age === "28-39" && p.age >= 28 && p.age <= 39) ||
        (input.age === "40+" && p.age >= 40)),
  );
}
/** Balanced cycling through the matching seed library, not invented independent people. */
export function samplePanel(input: StudyInput) {
  const pool = eligiblePersonas(input);
  if (!pool.length)
    throw new Error("No seed profiles match this panel. Broaden the filters.");
  return Array.from({ length: input.sampleSize }, (_, index) => ({
    persona: pool[index % pool.length],
    draw: index + 1,
  }));
}

export type Five = [number, number, number, number, number];
export type Persona = {
  id: string;
  name: string;
  age: number;
  gender: string;
  city: string;
  tier: string;
  nccs: string;
  occupation: string;
  household_income_lpa: number;
  primary_channel: string;
  mindset: string;
};
export const CATEGORIES = [
  "Personal care",
  "Snacks & beverages",
  "Home care",
] as const;
export const CHANNELS = [
  "Quick commerce",
  "Modern trade",
  "General trade",
] as const;
export const LANGUAGES = [
  "English",
  "Hinglish",
  "Hindi",
  "Marathi",
  "Tamil",
  "Telugu",
  "Bengali",
] as const;
export const ANCHORS = [
  "I would definitely not buy this product. The price or concept makes no sense for me.",
  "I would probably not buy this. I prefer my current brand and see no reason to switch.",
  "I am neutral and unsure if I would buy this product.",
  "I would probably buy this product if I saw it in store or on an app.",
  "I would definitely buy this product immediately; it fits my needs and budget perfectly.",
] as const;
export const THEMES = [
  "Price & value",
  "Ingredients & claims",
  "Packaging",
  "Brand trust",
  "Convenience",
  "Family fit",
  "Taste & experience",
] as const;
export type Theme = (typeof THEMES)[number];
export type Concept = {
  id: string;
  name: string;
  price: number;
  packSize: number;
  unit: "g" | "ml" | "units";
  description: string;
  image?: string;
};
export type StudyInput = {
  language: (typeof LANGUAGES)[number];
  name: string;
  category: (typeof CATEGORIES)[number];
  channel: (typeof CHANNELS)[number];
  concepts: Concept[];
  tiers: string[];
  nccs: string[];
  age: "all" | "18-27" | "28-39" | "40+";
  sampleSize: number;
  mode: "demo" | "live";
  mapping: "paper" | "softmax";
  temperature: number;
  anchors: string[];
};
export type Reaction = {
  id: string;
  conceptId: string;
  persona: Persona;
  draw: number;
  text: string;
  drivers: Theme[];
  objections: Theme[];
  similarities: Five;
  probabilities: Five;
};
export type ConceptResult = {
  conceptId: string;
  count: number;
  distribution: Five;
  mean: number;
  topTwo: number;
};
export type Result = {
  clusters?: {
    id: string;
    conceptId: string;
    label: string;
    size: number;
    exampleIds: string[];
    method: "embedding cosine k-means" | "demo probability grouping";
  }[];
  reactions: Reaction[];
  concepts: ConceptResult[];
  uniquePersonas: number;
  generatedAt: number;
  reactionModel: string;
  embeddingModel: string;
  anchorVersion: string;
  calibrated: false;
};
export type Study = {
  id: string;
  input: StudyInput;
  status: "draft" | "running" | "completed" | "failed";
  progress: number;
  total: number;
  error?: string;
  result?: Result;
  createdAt: number;
  updatedAt: number;
};
export type StudySummary = Omit<Study, "input" | "result"> & {
  name: string;
  mode: "demo" | "live";
  conceptCount: number;
  sampleSize: number;
};
export type Benchmark = { conceptId: string; ratings: number[] };

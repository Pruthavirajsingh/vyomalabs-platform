export const SPECIALIST_DASHBOARDS = [
  {
    id: "scraper",
    name: "Vyoma Scraper",
    category: "Web data",
    icon: "globe",
    description: "Define sources and organise web collection projects.",
    heading: "Build a collection around your sources.",
    projectLabel: "collection",
    action: "Save collection",
    fields: [
      {
        key: "sources",
        label: "Source URLs",
        placeholder: "https://example.com/research\nOne URL per line",
        multiline: true,
      },
      {
        key: "fields",
        label: "Information to collect",
        placeholder: "Title, publication date, author, article text",
        multiline: true,
      },
      {
        key: "boundaries",
        label: "Collection boundaries",
        placeholder:
          "Allowed pages, exclusions, permissions, and request limits",
        multiline: true,
      },
    ],
    modes: [
      "Structured extraction",
      "Research collection",
      "Content monitoring",
    ],
    note: "Saving creates a collection brief. No website is fetched until a collection service is connected.",
  },
  {
    id: "sentinel",
    name: "Vyoma Sentinel",
    category: "AI security",
    icon: "shield",
    description: "Scope adversarial evaluations and review test plans.",
    heading: "Put your AI system’s boundaries to the test.",
    projectLabel: "evaluation",
    action: "Save evaluation",
    fields: [
      {
        key: "system",
        label: "System under evaluation",
        placeholder: "Application name, model, and deployment context",
        multiline: false,
      },
      {
        key: "scope",
        label: "Authorised scope",
        placeholder:
          "What you have permission to test, and what is out of scope",
        multiline: true,
      },
      {
        key: "criteria",
        label: "Test cases and review criteria",
        placeholder:
          "Inputs to examine, expected boundaries, and evidence to retain",
        multiline: true,
      },
    ],
    modes: ["Prompt injection", "Tool safety", "Information exposure"],
    note: "Saving creates an evaluation plan. No endpoint is probed and no security finding is generated without a connected evaluation service.",
  },
  {
    id: "predict",
    name: "Vyoma Predict",
    category: "Consumer research",
    icon: "chart",
    description: "Test product concepts with synthetic consumer panels.",
    heading: "Understand the concept before the launch.",
    projectLabel: "study",
    action: "Save study",
    fields: [
      {
        key: "source",
        label: "Dataset reference",
        placeholder: "Dataset name or location; date and value columns",
        multiline: false,
      },
      {
        key: "horizon",
        label: "Frequency and forecast horizon",
        placeholder: "Monthly observations; forecast the next 12 months",
        multiline: false,
      },
      {
        key: "assumptions",
        label: "Assumptions and validation",
        placeholder:
          "Seasonality, missing data, evaluation window, and uncertainty requirements",
        multiline: true,
      },
    ],
    modes: ["Concept test", "A/B comparison", "Human benchmark"],
    note: "Demo studies are illustrative fixtures. Live studies require configured model services and human-panel validation.",
  },
  {
    id: "indic-lm",
    name: "Vyoma IndicLM",
    category: "Model adaptation",
    icon: "model",
    description: "Plan domain adaptation and evaluation for language models.",
    heading: "Adapt a model to the task and its language.",
    projectLabel: "adaptation",
    action: "Save adaptation",
    fields: [
      {
        key: "model",
        label: "Base model and licence",
        placeholder: "Open-weight model, version, and applicable licence",
        multiline: false,
      },
      {
        key: "domain",
        label: "Domain and languages",
        placeholder: "Intended task, audience, domain, and Indian languages",
        multiline: true,
      },
      {
        key: "data",
        label: "Training and evaluation plan",
        placeholder:
          "Authorised data sources, adaptation approach, and evaluation criteria",
        multiline: true,
      },
    ],
    modes: ["Instruction tuning", "Domain adaptation", "Model evaluation"],
    note: "Saving records an adaptation brief. No training job is started and no model weights are created without a connected training service.",
  },
  {
    id: "geo",
    name: "Vyoma Geo",
    category: "Geospatial analysis",
    icon: "map",
    description: "Define imagery studies, regions, and changes to examine.",
    heading: "Give each change a place and a context.",
    projectLabel: "study",
    action: "Save study",
    fields: [
      {
        key: "region",
        label: "Area of interest",
        placeholder:
          "Region name, bounding coordinates, or a boundary reference",
        multiline: false,
      },
      {
        key: "imagery",
        label: "Imagery and observation dates",
        placeholder:
          "Authorised imagery source, resolution, and dates to compare",
        multiline: true,
      },
      {
        key: "criteria",
        label: "Features and review criteria",
        placeholder: "Infrastructure, land-use classes, or objects to examine",
        multiline: true,
      },
    ],
    modes: ["Change detection", "Land-use analysis", "Object detection"],
    note: "Saving creates a geospatial study brief. It does not load satellite data or produce detection results without a connected analysis service.",
  },
] as const;

export type SpecialistId = (typeof SPECIALIST_DASHBOARDS)[number]["id"];
export function getSpecialistDashboard(id: string) {
  return SPECIALIST_DASHBOARDS.find((item) => item.id === id);
}

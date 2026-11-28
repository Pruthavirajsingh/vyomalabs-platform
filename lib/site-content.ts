// Public product scope is grounded in the organisation brief and research dossier.
// Present the finished offering per the owner's direction; do not publish internal
// prototype labels, research planning instructions, or unverified performance claims.
// NOS is separate from Vyoma Scraper; do not transfer NOS-specific capabilities.
export const CONTACT_EMAIL = "hello@vyomalabs.ai";
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`;

export const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/solutions", label: "Solutions" },
  { href: "/offerings", label: "Engineering" },
  { href: "/research", label: "Research" },
  { href: "/company", label: "Company" },
] as const;

export const PRODUCTS = [
  {
    slug: "ai",
    name: "Vyoma AI",
    mark: "Ai",
    group: "Knowledge",
    category: "Research & reasoning",
    headline: "A clearer path from question to understanding.",
    description:
      "An AI workspace for examining information, developing ideas, and turning research into considered work.",
    detail:
      "Complex questions rarely arrive with all the context in one place. Vyoma AI brings assistance to the process of understanding information, exploring an argument, and shaping a response that remains yours to evaluate.",
    input: "Questions, context, and reference material",
    output: "Analysis, synthesis, and working drafts",
    capabilities: [
      {
        title: "Explore the question",
        body: "Break an unfamiliar subject into questions you can examine and approaches you can compare.",
      },
      {
        title: "Develop the analysis",
        body: "Work through information, identify relevant themes, and develop a structured view.",
      },
      {
        title: "Shape the result",
        body: "Move from initial reasoning to a brief, a draft, or a direction for further research.",
      },
    ],
    audiences: [
      "Research teams",
      "Knowledge professionals",
      "Writers & analysts",
    ],
  },
  {
    slug: "ocr",
    name: "Vyoma OCR",
    mark: "Oc",
    group: "Data",
    category: "Document intelligence",
    headline: "From complex documents to structured information.",
    description:
      "Extract and structure information from scanned records, complex Indian documents, and multilingual PDFs.",
    detail:
      "Vyoma OCR combines text extraction with document layout understanding to organise information from complex records. Its focus includes scanned Indian documents and multilingual PDFs, making their content available for review and further processing.",
    input: "Scanned records, document images, and multilingual PDFs",
    output: "Extracted and structured document information",
    capabilities: [
      {
        title: "Read scanned records",
        body: "Extract text from scanned documents and records that are difficult to use through text-only tools.",
      },
      {
        title: "Interpret the layout",
        body: "Use the structure of a document to understand how its information is arranged.",
      },
      {
        title: "Structure the information",
        body: "Organise extracted content for review, analysis, and document workflows.",
      },
    ],
    audiences: [
      "Document operations",
      "Research institutions",
      "Multilingual information teams",
    ],
  },
  {
    slug: "code",
    name: "Vyoma Code",
    mark: "Cd",
    group: "Development",
    category: "Autonomous coding agent",
    headline:
      "Understand the repository. Implement the change. Test the result.",
    description:
      "An autonomous coding agent that understands repositories, modifies code, runs tests, and investigates software failures.",
    detail:
      "Vyoma Code works at the repository level, bringing code understanding and tool use into the development process. It can make changes, execute tests, and debug failures, with the resulting work available for engineering review.",
    input: "A software repository and a development task",
    output: "Code changes, test results, and debugging work",
    capabilities: [
      {
        title: "Understand the repository",
        body: "Examine the codebase and the context relevant to a development task.",
      },
      {
        title: "Make the change",
        body: "Modify code within the repository using agent-driven tools.",
      },
      {
        title: "Test and debug",
        body: "Run tests, investigate failures, and work through software defects.",
      },
    ],
    audiences: [
      "Software engineering teams",
      "Technical founders",
      "Developer tooling teams",
    ],
  },
  {
    slug: "scraper",
    name: "Vyoma Scraper",
    mark: "Sc",
    group: "Data",
    category: "Web data",
    headline: "Turn distributed web content into structured knowledge.",
    description:
      "Collect and organise web information for research, analysis, and data-driven applications.",
    detail:
      "The information a project needs is often spread across many pages and formats. Vyoma Scraper supports the collection and structuring of web content so teams can move from gathering material to working with it.",
    input: "Relevant web content",
    output: "Organised datasets and research material",
    capabilities: [
      {
        title: "Collect relevant material",
        body: "Bring web content into a defined collection process centred on your research needs.",
      },
      {
        title: "Give information structure",
        body: "Organise collected material into a form that supports comparison and analysis.",
      },
      {
        title: "Build on the dataset",
        body: "Prepare information for research workflows and data applications.",
      },
    ],
    audiences: ["Data teams", "Research operations", "Application developers"],
  },
  {
    slug: "sentinel",
    name: "Vyoma Sentinel",
    mark: "Se",
    group: "Security",
    category: "AI security & evaluation",
    headline: "Test the boundaries of your AI systems.",
    description:
      "Evaluate AI systems against prompt injection, unsafe tool use, data leakage, and adversarial inputs.",
    detail:
      "Vyoma Sentinel is a testing framework for examining how AI systems behave under adversarial conditions. It supports red-teaming and robustness evaluation across model inputs, tool interactions, and information boundaries.",
    input: "An AI system and defined adversarial test cases",
    output: "Security evaluation findings for review",
    capabilities: [
      {
        title: "Probe adversarial inputs",
        body: "Test how a system responds to prompt injection and other adversarial inputs.",
      },
      {
        title: "Examine tool behaviour",
        body: "Evaluate unsafe tool use and the boundaries around actions available to the system.",
      },
      {
        title: "Assess information exposure",
        body: "Test for data leakage as part of an AI security and robustness evaluation.",
      },
    ],
    audiences: [
      "AI engineering teams",
      "Security teams",
      "AI evaluation researchers",
    ],
  },
  {
    slug: "voice",
    name: "Vyoma Voice",
    mark: "Vo",
    group: "Language",
    category: "Indic speech intelligence",
    headline: "Understand speech across Indic language contexts.",
    description:
      "Speech-to-text, language identification, transcription, and translation for Indian-language audio.",
    detail:
      "Vyoma Voice focuses on speech intelligence for Indian languages. It brings together transcription, language identification, and translation, with a research focus on multilingual speech recognition, Indic datasets, and accent robustness.",
    input: "Indian-language speech recordings",
    output: "Transcripts, identified languages, and translations",
    capabilities: [
      {
        title: "Transcribe speech",
        body: "Convert Indian-language speech into written transcripts.",
      },
      {
        title: "Identify the language",
        body: "Determine the language present in spoken input.",
      },
      {
        title: "Translate spoken information",
        body: "Translate speech content for use across language contexts.",
      },
    ],
    audiences: [
      "Multilingual service teams",
      "Speech application developers",
      "Language researchers",
    ],
  },
  {
    slug: "predict",
    name: "Vyoma Predict",
    mark: "Pr",
    group: "Intelligence",
    category: "Synthetic consumer research",
    headline: "Examine a product concept before the launch.",
    description:
      "Test product concepts, prices, and packaging with synthetic Indian consumer panels, then compare with human benchmarks.",
    detail:
      "Vyoma Predict supports early concept screening for FMCG and D2C teams. Compare purchase-intent distributions, examine synthetic reactions, and test assumptions against a separately collected human panel. Demo results are illustrative; synthetic results are not validated sales forecasts.",
    input: "Product concepts, purchase context, and a defined seed panel",
    output: "Synthetic purchase-intent distributions and reactions for review",
    capabilities: [
      {
        title: "Define the concept",
        body: "Bring packaging, positioning, price, and pack size into one study.",
      },
      {
        title: "Compare synthetic reactions",
        body: "Examine purchase-intent distributions across concepts and the selected panel.",
      },
      {
        title: "Check against human evidence",
        body: "Import real ratings and separate temperature fitting from held-out evaluation.",
      },
    ],
    audiences: [
      "FMCG and D2C teams",
      "Consumer researchers",
      "Packaging and brand agencies",
    ],
  },
  {
    slug: "indic-lm",
    name: "Vyoma IndicLM",
    mark: "In",
    group: "Language",
    category: "Domain-adapted language models",
    headline: "Adapt open-weight models to specialised Indian-domain tasks.",
    description:
      "Fine-tuning and instruction tuning of existing open-weight language models for specialised Indian-domain analysis.",
    detail:
      "Vyoma IndicLM adapts existing open-weight language models to specialised Indian-domain tasks. Its work centres on domain-specific training material, synthetic data generation, instruction tuning, and model evaluation.",
    input: "Open-weight models and specialised training material",
    output: "Domain-adapted language models and evaluation results",
    capabilities: [
      {
        title: "Prepare domain-specific data",
        body: "Develop training material, including synthetic data, for a defined analytical task.",
      },
      {
        title: "Adapt the model",
        body: "Use fine-tuning and instruction tuning to specialise an existing open-weight model.",
      },
      {
        title: "Evaluate the adaptation",
        body: "Assess model performance against the requirements of the target task.",
      },
    ],
    audiences: [
      "Applied AI teams",
      "Domain researchers",
      "Model adaptation teams",
    ],
  },
  {
    slug: "geo",
    name: "Vyoma Geo",
    mark: "Ge",
    group: "Intelligence",
    category: "Satellite imagery intelligence",
    headline: "Read the changes in the landscape.",
    description:
      "Analyse satellite imagery to detect infrastructure changes, land-use patterns, and objects of interest.",
    detail:
      "Vyoma Geo applies computer vision to satellite imagery. It uses image segmentation and object detection to examine infrastructure, land use, and other visible features in geospatial datasets.",
    input: "Satellite imagery and geospatial datasets",
    output: "Detected changes, land-use patterns, and objects",
    capabilities: [
      {
        title: "Detect infrastructure changes",
        body: "Examine satellite imagery for changes in infrastructure.",
      },
      {
        title: "Analyse land-use patterns",
        body: "Use image segmentation to study how land is represented and used.",
      },
      {
        title: "Identify objects",
        body: "Apply object detection to features of interest within satellite images.",
      },
    ],
    audiences: [
      "Geospatial analysts",
      "Infrastructure researchers",
      "Environmental & land-use teams",
    ],
  },
] as const;

export const PRODUCT_GROUPS = [
  "All products",
  "Knowledge",
  "Data",
  "Development",
  "Security",
  "Language",
  "Intelligence",
] as const;
export type Product = (typeof PRODUCTS)[number];

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}

export const SOLUTIONS = [
  {
    id: "research",
    name: "Research & knowledge",
    title: "Give analysis a stronger foundation.",
    description:
      "Turn scattered source material into a coherent basis for research. Digitise documents, collect web information, and develop an analysis that your team can examine.",
    stages: [
      "Make source material accessible",
      "Organise the information",
      "Develop and review the analysis",
    ],
    products: ["ocr", "scraper", "ai"],
  },
  {
    id: "data",
    name: "Data & operations",
    title: "Turn complex records into usable data.",
    description:
      "Extract and structure information from scanned records and multilingual PDFs, and collect relevant web content for research and operational analysis.",
    stages: [
      "Identify the information required",
      "Extract and structure the content",
      "Prepare the result for its next use",
    ],
    products: ["ocr", "scraper"],
  },
  {
    id: "engineering",
    name: "Software & product",
    title: "Move from repository context to tested changes.",
    description:
      "Use repository-level code understanding to make changes, run tests, and investigate failures. Bring AI security evaluation into the engineering process where systems use models and tools.",
    stages: [
      "Understand the repository and task",
      "Modify code, run tests, and debug",
      "Evaluate AI system behaviour where relevant",
    ],
    products: ["code", "sentinel"],
  },
  {
    id: "language",
    name: "Language & access",
    title: "Work with speech, documents, and domain-specific language models.",
    description:
      "Transcribe and translate Indian-language speech, extract information from multilingual documents, and adapt open-weight models to specialised Indian-domain tasks.",
    stages: [
      "Identify the language and domain",
      "Transcribe, extract, or adapt for the task",
      "Review the output and evaluate its use",
    ],
    products: ["voice", "ocr", "indic-lm"],
  },
  {
    id: "security",
    name: "AI security & evaluation",
    title: "Examine how your AI system behaves under pressure.",
    description:
      "Evaluate prompt injection, unsafe tool use, data leakage, and adversarial inputs. Use the findings to understand weaknesses and guide further engineering work.",
    stages: [
      "Define the system and test scope",
      "Run adversarial evaluations",
      "Review findings and investigate weaknesses",
    ],
    products: ["sentinel"],
  },
] as const;

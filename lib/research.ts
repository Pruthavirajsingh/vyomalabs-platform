// Editorial research content based on the supplied organisation brief and research
// dossier. Agenda and methodology notes describe questions and intended methods;
// they do not represent completed studies, benchmark results, or published papers.
export const RESEARCH_AREAS = [
  {
    title: "AI evaluation & red-teaming",
    description:
      "Test model behaviour, adversarial robustness, tool use, bias, and the reliability of generated information.",
  },
  {
    title: "Computational social science & OSINT",
    description:
      "Study information ecosystems through public data collection, network analysis, and evidence-led investigation.",
  },
  {
    title: "Algorithmic auditing & explainability",
    description:
      "Examine how systems reach decisions, what shapes their behaviour, and where their limits become consequential.",
  },
  {
    title: "Cybersecurity & threat intelligence",
    description:
      "Investigate software vulnerabilities, digital infrastructure, and the resilience of connected systems.",
  },
  {
    title: "Applied prototyping",
    description:
      "Translate research questions into working tools, data pipelines, and interfaces that make an idea testable.",
  },
  {
    title: "Quantitative modelling & simulation",
    description:
      "Use statistical methods, forecasting, and simulation to examine patterns, assumptions, and possible outcomes.",
  },
] as const;

export type ResearchSection = {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
};

export type ResearchPost = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  cover: "agenda" | "evaluation" | "documents";
  introduction: string[];
  sections: ResearchSection[];
};

export const RESEARCH_POSTS: ResearchPost[] = [
  {
    slug: "our-research-agenda",
    title: "The questions shaping Vyoma’s research",
    category: "Research agenda",
    summary:
      "Our direction across AI evaluation, information ecosystems, model behaviour, and applied research, and the standards that connect them.",
    cover: "agenda",
    introduction: [
      "Building an AI product brings research questions into direct contact with practical requirements. A coding agent must act within a repository. A document system must interpret information across layouts and languages. A forecast must remain useful when the future differs from the past.",
      "Our research agenda begins with those points of contact. We want to understand the behaviour of the systems we build, develop methods for examining them, and turn the resulting knowledge into tools that people can use. The agenda below sets out the areas in which we intend to deepen that work.",
    ],
    sections: [
      {
        id: "systems-evaluation",
        title: "Understanding how AI systems behave",
        paragraphs: [
          "A model’s response is only one part of a system’s behaviour. The information it receives, the tools it can use, and the actions it is allowed to take all affect what happens in practice.",
          "Our evaluation agenda includes hallucinations, bias, adversarial inputs, and the boundaries around tool use. We are interested in experiments that distinguish a useful response from a reliable process, with findings tied to the conditions under which they were observed.",
        ],
      },
      {
        id: "information-ecosystems",
        title: "Studying information in context",
        paragraphs: [
          "Public information is distributed across news, institutional records, technical repositories, and social platforms. Collection alone does not explain how that information moves, what it represents, or whether the available sample is adequate.",
          "Computational social science and open-source intelligence provide a way to examine those relationships. Our interests include network analysis, information ecosystems, and the spread of competing narratives. Collection methods, provenance, and the limits of inference belong within the analysis.",
        ],
      },
      {
        id: "auditing-resilience",
        title: "Examining decisions and digital resilience",
        paragraphs: [
          "Algorithmic auditing asks how a system reaches a result and which assumptions influence it. Explainability gives those questions a form that technical and non-technical reviewers can examine.",
          "Alongside that work, our cybersecurity research interests include vulnerabilities in software and digital infrastructure. The aim is to develop a clearer understanding of system behaviour and the conditions that affect resilience.",
        ],
      },
      {
        id: "models-language-documents",
        title: "Working across language, documents, and place",
        paragraphs: [
          "The Vyoma portfolio provides a set of concrete research contexts. Indic speech raises questions about multilingual recognition and accent robustness. Complex Indian documents require attention to text, layout, and language. Satellite imagery introduces spatial structure and the detection of change.",
          "We also intend to examine domain adaptation of open-weight language models, repository-level agent behaviour, and predictive modelling for selected public-interest applications. Each domain needs its own evaluation conditions; a single headline measure cannot carry every interpretation.",
        ],
      },
      {
        id: "prototypes-simulations",
        title: "Making research questions testable",
        paragraphs: [
          "A prototype gives an idea operational form. A data pipeline, a search interface, or a small simulation can make assumptions visible and reveal where a proposed method needs further work.",
          "Our agenda includes statistical modelling, network methods, forecasting, and simulation. We intend to use these tools to examine defined questions and compare possible explanations, with uncertainty considered alongside the output.",
        ],
      },
      {
        id: "reproducible-record",
        title: "Keeping a record others can examine",
        paragraphs: [
          "Research becomes more useful when its basis can be inspected. Our ambition is to connect code, data preparation, experimental conditions, and technical explanation so that a result can be understood in context.",
          "That requires disciplined documentation and communication. A technical note should make the research question, method, evidence, and limitations clear enough for another person to assess the work. These are the standards we want to strengthen as the research programme develops.",
        ],
        points: [
          "State the question and assumptions.",
          "Document data provenance and preparation.",
          "Record experimental conditions and observations.",
          "Explain limitations and uncertainty.",
          "Make technical conclusions intelligible to the people using them.",
        ],
      },
    ],
  },
  {
    slug: "evaluating-ai-systems",
    title: "Evaluating an AI system beyond its answer",
    category: "Methodology",
    summary:
      "A perspective on examining adversarial inputs, tool behaviour, and information boundaries within an AI evaluation.",
    cover: "evaluation",
    introduction: [
      "An AI system may produce a convincing answer while taking a path that deserves closer examination. For a system connected to tools or sensitive information, the evaluation question extends to the actions it takes and the boundaries it respects.",
      "This note outlines the questions behind our AI evaluation and red-teaming agenda. It describes an approach to investigation, rather than reporting results from a completed benchmark.",
    ],
    sections: [
      {
        id: "define-system",
        title: "Define the system being evaluated",
        paragraphs: [
          "A meaningful evaluation needs a defined subject: the model, the surrounding application, the tools available to it, and the information the system is allowed to use.",
          "The intended task matters as well. A test should explain what successful behaviour would look like and which outcomes would count as a failure. Without that frame, an observation is difficult to interpret or compare.",
        ],
      },
      {
        id: "adversarial-conditions",
        title: "Introduce controlled adversarial conditions",
        paragraphs: [
          "Prompt injection, unsafe tool use, data leakage, and other adversarial inputs are distinct questions. They should be investigated through test cases with a stated purpose and an observable outcome.",
          "Our interest is in controlled experiments that reveal behaviour under defined conditions. Testing should make clear which part of the system was exposed to the input and what the system did in response.",
        ],
      },
      {
        id: "observe-process",
        title: "Observe the process as well as the response",
        paragraphs: [
          "For tool-using systems, the final text can omit important parts of the interaction. The sequence of tool use, the information retrieved, and the actions attempted can provide evidence that the final answer does not contain.",
          "Keeping those observations connected to a test case supports later investigation. It also helps distinguish a failure in the model’s response from a weakness elsewhere in the application.",
        ],
      },
      {
        id: "interpret-evidence",
        title: "Interpret findings within their scope",
        paragraphs: [
          "An evaluation finding belongs to the conditions in which it was produced. A test that exposes a weakness is useful evidence; a test that does not expose one still has a limited scope.",
          "The goal is to make the result intelligible: what was examined, what was observed, and what remains unresolved. This is the basis for an engineering review and for deciding what to investigate next.",
        ],
      },
      {
        id: "document-method",
        title: "Document enough to support another examination",
        paragraphs: [
          "A useful evaluation record preserves the test objective, inputs, system configuration, observed behaviour, and reasoning behind the finding.",
          "Reproducible documentation is a research ambition in its own right. It allows the method to be examined separately from the conclusion and provides a clearer basis for subsequent work.",
        ],
      },
    ],
  },
  {
    slug: "document-intelligence",
    title: "Reading documents as structured information",
    category: "Research perspective",
    summary:
      "Why the questions behind document intelligence extend from text extraction to layout, language, and the interpretation of complex records.",
    cover: "documents",
    introduction: [
      "A scanned record is an image of information. Turning that image into usable material raises several questions: which text is present, how it is arranged, which language it uses, and how the parts relate to each other.",
      "The research direction behind Vyoma OCR considers those questions together, with particular attention to complex Indian documents, scanned records, and multilingual PDFs.",
    ],
    sections: [
      {
        id: "text-extraction",
        title: "Begin with the visible text",
        paragraphs: [
          "Text extraction establishes a starting point for working with a scanned record. The result provides material that can be searched, reviewed, and passed into later stages of a document workflow.",
          "The research question is more specific than whether text appears in the output. It concerns which information has been extracted and how the extraction behaves across the document types being examined.",
        ],
      },
      {
        id: "layout-context",
        title: "Retain the context provided by layout",
        paragraphs: [
          "A document’s arrangement contributes to its interpretation. Headings, sections, and spatial relationships can affect how individual pieces of text should be understood.",
          "Layout understanding therefore sits alongside OCR in our research direction. The aim is to examine how a system can retain useful structure while moving from a document image to extracted information.",
        ],
      },
      {
        id: "language-context",
        title: "Account for language within the record",
        paragraphs: [
          "Multilingual PDFs and Indian records bring language into the extraction problem itself. The language used in a document is part of the context in which its content needs to be examined.",
          "This connects document intelligence with broader questions in multilingual AI. Evaluation needs to consider the documents and language contexts the system is intended to support.",
        ],
      },
      {
        id: "structured-output",
        title: "Make the resulting information reviewable",
        paragraphs: [
          "Structured extraction gives the output a form that can be examined and used in subsequent work. That makes the relationship between the source record and the extracted information important.",
          "A research approach should ask how the output will be reviewed, which errors matter in the intended workflow, and how a reviewer can investigate an uncertain result.",
        ],
      },
      {
        id: "evaluation-questions",
        title: "Keep the evaluation connected to the document",
        paragraphs: [
          "The questions for an evaluation follow from the task: text extraction, layout interpretation, language handling, and information structuring deserve their own examination.",
          "Our ambition is to investigate those stages with methods that make the source material, conditions, and limitations clear. The objective is a document workflow whose outputs can be assessed with reference to the records they came from.",
        ],
      },
    ],
  },
];

export function getResearchPost(slug: string) {
  return RESEARCH_POSTS.find((post) => post.slug === slug);
}
export function getReadingTime(post: ResearchPost) {
  const text = [
    post.title,
    post.summary,
    ...post.introduction,
    ...post.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.points || []),
    ]),
  ].join(" ");
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}

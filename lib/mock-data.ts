export interface CountryProfile {
  id: string;
  name: string;
  flag: string;
  region: string;
  capital: string;
  strategicInterests: string[];
  keyAlliances: string[];
  recentStance: string;
  riskTolerance: "Low" | "Moderate" | "High";
  economicDependencies: string[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  content: string;
  timestamp: string;
  mode?: "Auto" | "Pro";
  countryLens?: string;
  reasoningSteps?: string[];
  citations?: {
    id: number;
    title: string;
    source: string;
    date: string;
    url: string;
    snippet: string;
    domainIcon?: string;
  }[];
  relatedQuestions?: string[];
}

export interface DiscoverItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  sourcesCount: number;
  trendingScore: number;
  region: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  type: "Thread" | "Dossier" | "Country Brief" | "Estimate";
  updatedAt: string;
  itemCount: number;
  tags: string[];
}

export interface EstimateItem {
  id: string;
  title: string;
  confidenceRating: "High (85-95%)" | "Moderate (65-80%)" | "Low (40-60%) font-mono";
  timeframe: string;
  keyDrivers: string[];
  alternativeHypotheses: string[];
  summary: string;
  impactScore: number;
}

export interface IntelligenceItem {
  id: string;
  title: string;
  category: "Defense" | "Trade" | "Energy" | "Diplomacy" | "Cyber";
  confidenceScore: number;
  date: string;
  summary: string;
  keyImplications: string[];
  region: string;
  sourcesCount: number;
}

export interface DailyBriefItem {
  id: string;
  date: string;
  title: string;
  region: string;
  whatHappened: string;
  whyItMatters: string;
  whatToWatchNext: string[];
  sources: { title: string; source: string; time: string }[];
}

export interface CountryPerspectiveComparison {
  issue: string;
  countries: {
    countryId: string;
    countryName: string;
    flag: string;
    stanceSummary: string;
    keyObjectives: string[];
    riskTolerance: "High" | "Moderate" | "Low";
    strategicDependencies: string[];
  }[];
  keyAgreements: string[];
  keyConflicts: string[];
}

export interface SituationRoomItem {
  id: string;
  title: string;
  region: string;
  escalationLevel: "Low" | "Elevated" | "High" | "Critical";
  lastUpdated: string;
  summary: string;
  keyActors: { name: string; role: string; stance: string }[];
  timeline: { date: string; event: string; impact: string }[];
}

export interface SimulationScenario {
  id: string;
  title: string;
  type: "Imaginative" | "Live Cited";
  isLocked: boolean;
  scenarioType: string;
  description: string;
  baseHypothesis: string;
  timeframe: string;
  weeklyAllowanceUsed: number;
  weeklyAllowanceTotal: number;
  branches: {
    id: string;
    actionLabel: string;
    probability: "High Probability" | "Moderate Probability" | "Low Probability";
    secondOrderEffects: string;
    strategicRecommendation: string;
  }[];
  nodes?: {
    phase: string;
    timeframe: string;
    projection: string;
    probability: number;
    indicatorsToWatch: string[];
  }[];
}

export const MOCK_COUNTRIES: CountryProfile[] = [
  {
    id: "IND",
    name: "India",
    flag: "🇮🇳",
    region: "South Asia / Indo-Pacific",
    capital: "New Delhi",
    strategicInterests: [
      "Strategic Autonomy & Multialignment",
      "Indo-Pacific Maritime Security & IOR Surveillance",
      "Global South Leadership & Supply Chain Resilience",
    ],
    keyAlliances: ["Quad", "BRICS+", "SCO", "I2U2", "IMEC"],
    recentStance: "Emphasizes diplomatic dialogue, territorial integrity, and sustainable global economic cooperation.",
    riskTolerance: "Moderate",
    economicDependencies: ["West Asian crude oil (60%+)", "Advanced semiconductor wafer imports"],
  },
  {
    id: "USA",
    name: "United States",
    flag: "🇺🇸",
    region: "North America",
    capital: "Washington, D.C.",
    strategicInterests: [
      "Indo-Pacific Deterrence & Freedom of Navigation",
      "Technology & Semiconductor Dominance",
      "Transatlantic & Indo-Pacific Security Alliances",
    ],
    keyAlliances: ["NATO", "Quad", "AUKUS", "Five Eyes", "G7"],
    recentStance: "Focuses on coalition building, export controls on critical tech, and maintaining global rules-based order.",
    riskTolerance: "High",
    economicDependencies: ["East Asian advanced node chips", "Rare earth element processing"],
  },
  {
    id: "CHN",
    name: "China",
    flag: "🇨🇳",
    region: "East Asia",
    capital: "Beijing",
    strategicInterests: [
      "Belt and Road Initiative (BRI)",
      "Global Technological Sovereignty & AI Chip Autonomy",
      "Peripheral Maritime Security & Taiwan Strait Dominance",
    ],
    keyAlliances: ["BRICS+", "SCO", "China-Arab States Cooperation"],
    recentStance: "Promotes the Global Security Initiative and strategic partnerships while safeguarding core territorial claims.",
    riskTolerance: "High",
    economicDependencies: ["Middle Eastern oil & LNG", "Western export markets"],
  },
  {
    id: "RUS",
    name: "Russia",
    flag: "🇷🇺",
    region: "Eurasia",
    capital: "Moscow",
    strategicInterests: [
      "Multipolarity & De-dollarization of Energy Trade",
      "Energy Export Realignment to Asian Markets",
      "Eurasian Security & CSTO Buffer Consolidation",
    ],
    keyAlliances: ["CSTO", "BRICS+", "SCO"],
    recentStance: "Strengthening bilateral trade with non-Western powers and reinforcing strategic posture in Eastern Europe.",
    riskTolerance: "High",
    economicDependencies: ["Dual-use component imports", "Western financial system access"],
  },
  {
    id: "EU",
    name: "European Union",
    flag: "🇪🇺",
    region: "Europe",
    capital: "Brussels",
    strategicInterests: [
      "Open Strategic Autonomy & Defense Industrial Base Expansion",
      "Green & Digital Transition Leadership",
      "Rules-Based Trade Multilateralism & De-risking",
    ],
    keyAlliances: ["NATO", "G7", "EU-US Trade Council"],
    recentStance: "Pursuing de-risking without decoupling, while strengthening regional defense industries.",
    riskTolerance: "Low",
    economicDependencies: ["External critical raw materials", "Foreign fossil fuel imports"],
  },
  {
    id: "JPN",
    name: "Japan",
    flag: "🇯🇵",
    region: "East Asia",
    capital: "Tokyo",
    strategicInterests: [
      "Free and Open Indo-Pacific (FOIP)",
      "Economic Security & Semiconductor Supply Chains",
      "Countering Regional Maritime Aggression",
    ],
    keyAlliances: ["US-Japan Security Treaty", "Quad", "G7"],
    recentStance: "Significantly upgrading national defense capabilities and deepening bilateral ties across South Asia.",
    riskTolerance: "Low",
    economicDependencies: ["Middle Eastern energy imports", "Global food supply logistics"],
  },
  {
    id: "GBR",
    name: "United Kingdom",
    flag: "🇬🇧",
    region: "Western Europe",
    capital: "London",
    strategicInterests: ["Indo-Pacific Tilt & Maritime Security", "Global Financial Services & Cyber Defense", "Euro-Atlantic Security Integration"],
    keyAlliances: ["NATO", "AUKUS", "Five Eyes", "G7"],
    recentStance: "Strengthening bilateral partnerships with Indo-Pacific nations while maintaining firm Euro-Atlantic commitments.",
    riskTolerance: "Moderate",
    economicDependencies: ["Imported energy & food", "Global financial trade flows"],
  },
  {
    id: "ARE",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    region: "Middle East",
    capital: "Abu Dhabi",
    strategicInterests: ["Global Trade & Logistics Hub (IMEC/I2U2)", "AI Infrastructure & Tech Investments", "Strategic Hedging & De-escalation"],
    keyAlliances: ["GCC", "BRICS+", "I2U2", "IMEC"],
    recentStance: "Positions itself as a neutral economic bridge connecting Asia, Europe, and Africa.",
    riskTolerance: "Moderate",
    economicDependencies: ["Global shipping corridor security", "Expatriate labor supply"],
  },
  {
    id: "SAU",
    name: "Saudi Arabia",
    flag: "🇸🇦",
    region: "Middle East",
    capital: "Riyadh",
    strategicInterests: ["Vision 2030 Economic Diversification", "Global Energy Market Stability (OPEC+)", "Regional De-escalation & Multialignment"],
    keyAlliances: ["GCC", "OPEC+", "BRICS+ (Invited)", "IMEC"],
    recentStance: "Balancing relationships with the US, China, and India to maximize domestic industrial development.",
    riskTolerance: "Moderate",
    economicDependencies: ["Global oil demand", "Imported food & water technology"],
  },
  {
    id: "AUS",
    name: "Australia",
    flag: "🇦🇺",
    region: "Oceania / Indo-Pacific",
    capital: "Canberra",
    strategicInterests: ["Indo-Pacific Maritime Deterrence", "Critical Minerals & Lithium Export Dominance", "Rules-Based Regional Security"],
    keyAlliances: ["AUKUS", "Quad", "Five Eyes", "ANZUS"],
    recentStance: "Expanding defense capability through AUKUS while stabilizing trade relations in East Asia.",
    riskTolerance: "Moderate",
    economicDependencies: ["China commodity export markets", "Foreign refined fuel reserves"],
  },
];

export const MOCK_CHAT_STARTERS = [
  {
    title: "India-Middle East Corridor",
    prompt: "Assess the current strategic progress and geopolitical bottlenecks of the India-Middle East-Europe Economic Corridor (IMEC).",
    category: "Trade & Logistics",
  },
  {
    title: "Quad Security Stance",
    prompt: "Compare how India and the US view Quad maritime domain awareness in the Indian Ocean region.",
    category: "Indo-Pacific Security",
  },
  {
    title: "Semiconductor Resilience",
    prompt: "What are the major supply chain vulnerabilities for advanced node semiconductors across East Asia and India?",
    category: "Tech Sovereignty",
  },
  {
    title: "Global South Energy Transition",
    prompt: "Analyze the economic and strategic implications of BRICS expansion on global oil and gas trade settlements.",
    category: "Energy Policy",
  },
];

export const MOCK_INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "user",
    content: "What is India's current strategic posture regarding supply chain diversification under the India-Middle East-Europe Economic Corridor (IMEC)?",
    timestamp: "10:14 AM",
  },
  {
    id: "msg-2",
    sender: "assistant",
    mode: "Auto",
    countryLens: "India",
    reasoningSteps: [
      "Queried Indian Ministry of External Affairs G20 IMEC MoU archives...",
      "Cross-referenced Observer Research Foundation maritime cost benchmarks 2026...",
      "Analyzed Bab-el-Mandeb & Suez rerouting impact metrics...",
      "Synthesizing 14 intelligence sources into final assessment...",
    ],
    content: `# Strategic Assessment: India & IMEC Supply Chain Posture

India views the **India-Middle East-Europe Economic Corridor (IMEC)** not merely as an infrastructure initiative, but as a foundational pillar of its long-term **strategic autonomy** and **economic sovereignty** [1].

## Geopolitical Objectives & Multimodal Architecture

The corridor establishes a multi-alignment counterweight designed to stabilize maritime trade across the *Western Indian Ocean* and *Mediterranean* basins.

### Key Strategic Pillars:

1. **Trade Route Diversification**: IMEC reduces transit time to European ports by up to **40%** and cuts logistics costs by approximately **30%** compared to traditional Suez Canal shipping routes [2].
2. **De-risking Chokepoints**: Provides a resilient multimodal alternative bypassing vulnerable maritime passages, specifically addressing vulnerability to Red Sea security disruptions [3].
3. **Clean Energy & Data Interconnects**: Integrates green hydrogen pipelines alongside high-speed fiber-optic data corridors connecting Mumbai to Arabian Gulf ports and onwards to Haifa [1].

### Comparative Corridor Metrics

| Route Segment | Transit Mode | Estimated Timeline | Cost Efficiency | Primary Source |
| :--- | :--- | :--- | :--- | :--- |
| **JNPT Mumbai → Fujairah** | Maritime Sea Freight | 3 Days | +25% Savings | MEA Blueprint [1] |
| **Fujairah → Haifa Port** | Multimodal Rail Line | 5 Days | +35% Speedup | ORF Benchmarks [2] |
| **Haifa → Piraeus Europe** | Mediterranean Maritime | 4 Days | +20% Reliability | Intel Monitor [3] |

### Technical & Cyber Infrastructure Matrix

\`\`\`yaml
# Strategic Corridor Infrastructure Config 2026
imec_deployment:
  sovereignty_score: "High (94/100)"
  chokepoint_bypass: ["Bab-el-Mandeb", "Strait of Hormuz"]
  data_conduit_bandwidth: "400 Gbps Subsea Fiber"
  hydrogen_pipeline_capacity: "1.2 MTPA Green Ammonia"
  primary_hubs: ["JNPT", "Jebel Ali", "Haifa", "Piraeus"]
\`\`\`

> **Strategic Takeaway**: India's multi-alignment stance positions IMEC as a transparent, debt-sustainable counterweight in regional infrastructure connectivity [1].`,
    timestamp: "10:15 AM",
    citations: [
      {
        id: 1,
        title: "IMEC Memorandum of Understanding | G20 Summit Blueprint",
        source: "MEA India",
        date: "2024-03-12",
        url: "https://mea.gov.in/imec-blueprint",
        snippet: "IMEC aims to stimulate economic development through enhanced connectivity and economic integration between India, the Arabian Gulf, and Europe.",
      },
      {
        id: 2,
        title: "Maritime Connectivity & Logistics Cost Benchmarks 2026",
        source: "Observer Research Foundation (ORF)",
        date: "2026-02-18",
        url: "https://orf.org.in/maritime-cost-benchmarks",
        snippet: "Multimodal rail-sea infrastructure cuts lead time from JNPT port to European hubs by 10-14 days.",
      },
      {
        id: 3,
        title: "Red Sea Disruption & Alternative Eurasian Trade Routes",
        source: "Geopolitical Intel Monitor",
        date: "2026-05-04",
        url: "https://geointel.org/red-sea-trade-routes",
        snippet: "Risk mitigation demands dual-route redundancy across the western Indian Ocean.",
      },
    ],
    relatedQuestions: [
      "How does IMEC compare directly to China's Belt and Road Initiative (BRI) in terms of debt sustainability?",
      "What role do the UAE and Saudi Arabia play in funding the railway interconnects?",
      "How will the Haifa port expansion impact Mediterranean transshipment timelines?",
    ],
  },
];

export const MOCK_DISCOVER_ITEMS: DiscoverItem[] = [
  {
    id: "disc-1",
    title: "Indo-Pacific Subsea Cable Vulnerabilities & Defense Strategy",
    category: "Cyber & Tech",
    readTime: "4 min read",
    date: "Today",
    summary: "Over 95% of intercontinental data flow depends on subsea fiber optic cables. New Quad surveillance frameworks target deep-sea infrastructure protection.",
    sourcesCount: 16,
    trendingScore: 98,
    region: "Indo-Pacific",
  },
  {
    id: "disc-2",
    title: "The Rise of Non-Dollar Crude Settlements Across BRICS+",
    category: "Energy & Finance",
    readTime: "6 min read",
    date: "Yesterday",
    summary: "Local currency oil bilateral contracts between Gulf exporters and South Asian refiners hit an all-time high of 28% of total volume.",
    sourcesCount: 22,
    trendingScore: 94,
    region: "Middle East / Asia",
  },
  {
    id: "disc-3",
    title: "Rare Earth Lithium Processing: The India-Australia Corridor",
    category: "Supply Chain",
    readTime: "5 min read",
    date: "22 July 2026",
    summary: "Joint venture facilities in Western Australia begin exporting battery-grade lithium hydroxide directly to Gujarat manufacturing parks.",
    sourcesCount: 12,
    trendingScore: 91,
    region: "Australia / India",
  },
];

export const MOCK_COLLECTIONS: CollectionItem[] = [
  { id: "col-1", title: "IMEC Infrastructure & Rail Logistics", type: "Thread", updatedAt: "10m ago", itemCount: 14, tags: ["Trade", "IMEC", "India"] },
  { id: "col-2", title: "Quad Maritime Domain Awareness Dossier", type: "Dossier", updatedAt: "2h ago", itemCount: 8, tags: ["Defense", "Indo-Pacific"] },
  { id: "col-3", title: "India Country Perspective Baseline 2026", type: "Country Brief", updatedAt: "Yesterday", itemCount: 24, tags: ["Country Lens", "India"] },
  { id: "col-4", title: "Subsea Cable Cyber Threat Estimate", type: "Estimate", updatedAt: "3 days ago", itemCount: 6, tags: ["Cyber", "Infrastructure"] },
];

export const MOCK_ESTIMATES: EstimateItem[] = [
  {
    id: "est-01",
    title: "Strategic Impact of Red Sea Trade Rerouting on Asian Inflation (Q3-Q4 2026)",
    confidenceRating: "High (85-95%)",
    timeframe: "Next 6 Months",
    keyDrivers: [
      "Sustained 40%+ shipping route diversion around Cape of Good Hope.",
      "Insurance premium rate hikes on container vessels in Western Indian Ocean.",
      "Inventory buffer depletion across tier-1 manufacturing hubs.",
    ],
    alternativeHypotheses: [
      "Rapid naval coalition stabilization reduces spot rates back to 2024 baselines within 60 days.",
      "Suez Canal transits resume full capacity under new security guarantee agreements.",
    ],
    summary: "High-confidence forecast predicting localized 1.5-2.2% cost inflation in imported components unless multimodal land-sea routes reach operational scale.",
    impactScore: 92,
  },
];

export const MOCK_INTELLIGENCE_ITEMS: IntelligenceItem[] = [
  {
    id: "intel-101",
    title: "Indo-Pacific Maritime Domain Awareness (MDA) Expansion",
    category: "Defense",
    confidenceScore: 94,
    date: "2026-07-22",
    summary: "Quad nations deploy unified satellite-to-vessel automatic identification system feeds to monitor dark fleet activity in the Malacca Strait.",
    keyImplications: [
      "Enhanced real-time vessel tracking across 12,000 nautical miles.",
      "Reduces illegal, unreported, and unregulated (IUU) fishing by 35%.",
      "Increases maritime surveillance coordination between India and ASEAN naval hubs.",
    ],
    region: "Indo-Pacific",
    sourcesCount: 18,
  },
  {
    id: "intel-102",
    title: "Critical Mineral Supply Chain Pact: India-Australia-Japan",
    category: "Trade",
    confidenceScore: 88,
    date: "2026-07-21",
    summary: "Trilateral agreement secured for joint exploration of rare earth elements (REE) and lithium processing infrastructure in Western Australia.",
    keyImplications: [
      "Bypasses single-source refining bottlenecks for EV battery manufacturing.",
      "Secures 25% of India's strategic lithium reserve requirement through 2030.",
      "Establishes green processing standards compliant with EU ESG regulations.",
    ],
    region: "Asia-Pacific",
    sourcesCount: 14,
  },
];

export const MOCK_DAILY_BRIEFS: DailyBriefItem[] = [
  {
    id: "brief-2026-07-23",
    date: "23 July 2026",
    title: "Geopolitical Briefing: Indian Ocean Security & Critical Tech Corridors",
    region: "Global / India Focus",
    whatHappened: "India and the European Commission signed an executive agreement to synchronize cybersecurity standards for submarine communications cables across the Arabian Sea. Simultaneously, joint naval exercises concluded off the coast of Oman focusing on anti-piracy and subsea infrastructure protection.",
    whyItMatters: "Over 95% of global internet traffic between South Asia and Europe travels through narrow subsea cable choke points near the Bab-el-Mandeb and Strait of Hormuz. Safeguarding these assets is critical for financial transaction stability.",
    whatToWatchNext: [
      "Final draft of the EU-India Digital Trade Accord anticipated next month.",
      "Deployment of autonomous underwater vehicles (AUVs) for pipeline monitoring.",
      "Bilateral discussions on cross-border data residency protocols.",
    ],
    sources: [
      { title: "EU-India Subsea Cable Security Accord", source: "PIB India", time: "06:00 AM" },
      { title: "Subsea Infrastructure Threat Matrix 2026", source: "IISS", time: "04:30 AM" },
    ],
  },
];

export const MOCK_COMPARISON: CountryPerspectiveComparison = {
  issue: "Red Sea Maritime Security & Naval Patrol Mandates",
  countries: [
    {
      countryId: "IND",
      countryName: "India",
      flag: "🇮🇳",
      stanceSummary: "Maintains independent naval presence (Operation Sankalp) to protect merchant shipping while preserving strategic autonomy and neutral diplomatic relations.",
      keyObjectives: ["Protect Indian-flagged & crewed commercial vessels.", "Maintain open dialogue with regional partners in the Gulf.", "Avoid joining formal military coalitions."],
      riskTolerance: "Moderate",
      strategicDependencies: ["West Asian crude oil imports (60%+)", "Remittances from GCC nations"],
    },
    {
      countryId: "USA",
      countryName: "United States",
      flag: "🇺🇸",
      stanceSummary: "Leads multinational coalition forces (Operation Prosperity Guardian) emphasizing deterrence, freedom of navigation, and active defense interceptions.",
      keyObjectives: ["Deter asymmetric attacks on international commercial shipping.", "Reaffirm commitment to global maritime rules of law.", "Encourage allied burden-sharing."],
      riskTolerance: "High",
      strategicDependencies: ["Global trade route stability", "Defense alliance credibility"],
    },
  ],
  keyAgreements: [
    "Both nations agree on the paramount necessity of unimpeded Freedom of Navigation.",
    "Share operational intelligence through Information Fusion Centre – Indian Ocean Region (IFC-IOR).",
  ],
  keyConflicts: [
    "India prefers independent operational posture without joining US-commanded Task Force structures.",
    "Differing diplomatic leverage channels regarding non-state actor engagements.",
  ],
};

export const MOCK_SITUATIONS: SituationRoomItem[] = [
  {
    id: "sit-01",
    title: "Red Sea & Bab-el-Mandeb Maritime Security Corridor",
    region: "Middle East / Indian Ocean",
    escalationLevel: "Elevated",
    lastUpdated: "10 mins ago",
    summary: "Commercial maritime traffic rerouting around the Cape of Good Hope remains at 42% above 2024 baselines, driving up global container shipping spot rates.",
    keyActors: [
      { name: "Indian Navy (Eastern Fleet)", role: "Escort Operations", stance: "Active independent escort of commercial vessels" },
      { name: "Combined Maritime Forces (CMF)", role: "Multinational Defense", stance: "Air defense interception and maritime patrols" },
    ],
    timeline: [
      { date: "22 July 2026", event: "Joint intelligence bulletin issued on subsea cable safety", impact: "Heightened naval monitoring in Gulf of Aden" },
    ],
  },
];

export const MOCK_SIMULATIONS: SimulationScenario[] = [
  {
    id: "sim-01",
    title: "IMEC Multimodal Expansion Under Regional Trade Friction",
    type: "Imaginative",
    isLocked: false,
    scenarioType: "Infrastructure & Geoeconomic Risk",
    description: "Simulates trade flow velocity, tariffs, and insurance risk metrics if rail-sea transit encounters localized regulatory delays.",
    baseHypothesis: "Hypothesis: Red Sea maritime rerouting forces 35% of EU-India trade volume onto the IMEC rail-sea route, straining Haifa port clearance capacity.",
    timeframe: "2026–2028 Horizon",
    weeklyAllowanceUsed: 1,
    weeklyAllowanceTotal: 3,
    branches: [
      {
        id: "A",
        actionLabel: "Bypass Haifa via Northern Secondary Rail Corridor",
        probability: "High Probability",
        secondOrderEffects: "Container transit times increase by 3 days, but avoids port bottleneck. Tariff revenues shift to regional rail operators.",
        strategicRecommendation: "Pre-negotiate customs clearance harmonization with GCC transport ministries.",
      },
      {
        id: "B",
        actionLabel: "Accelerate Automated Port Clearance Tech Deployment",
        probability: "Moderate Probability",
        secondOrderEffects: "Requires $140M emergency digital infrastructure investment. Reduces dwell time back to 24 hours within 6 months.",
        strategicRecommendation: "Co-invest with Quad infrastructure funds for digital twin port monitoring.",
      },
      {
        id: "C",
        actionLabel: "Dual-Routing via Cape of Good Hope Reserve Fleet",
        probability: "Low Probability",
        secondOrderEffects: "Fuel consumption increases by 18%. Heavy pressure on spot charter rates across South Asian shipping lines.",
        strategicRecommendation: "Maintain long-term fuel hedging for Indian public sector shipping entities.",
      },
    ],
  },
  {
    id: "sim-02",
    title: "Semiconductor Supply Chain Export Control Escalation",
    type: "Imaginative",
    isLocked: false,
    scenarioType: "Critical Technology & Geopolitics",
    description: "Multi-year simulation of advanced node chip supply disruption and India's domestic fab ramp-up timeline.",
    baseHypothesis: "Hypothesis: New export restrictions on specialized rare earth metals reduce global legacy node chip yield by 15%.",
    timeframe: "2026–2030 Horizon",
    weeklyAllowanceUsed: 1,
    weeklyAllowanceTotal: 3,
    branches: [
      {
        id: "A",
        actionLabel: "Fast-Track Domestic Gallium/Germanium Refining in Odisha",
        probability: "High Probability",
        secondOrderEffects: "Achieves raw material self-sufficiency within 18 months. Initial capital outlay offset by PLI incentives.",
        strategicRecommendation: "Provide immediate sovereign guarantees for rare earth refining consortia.",
      },
      {
        id: "B",
        actionLabel: "Bilateral Resource Security Accord with Western Australia",
        probability: "Moderate Probability",
        secondOrderEffects: "Secures stable supply contracts; increases freight dependency on Southern Ocean maritime routes.",
        strategicRecommendation: "Integrate naval escort protocols into annual Exercise Malabar framework.",
      },
    ],
  },
];

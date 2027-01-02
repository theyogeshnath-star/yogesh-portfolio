export interface Arch3DNodeDef {
  id: string;
  label: string;
  short: string;
  layer: string;
  pos: [number, number, number];
  accent: string;
  summary: string;
  details: string[];
  portfolioLink: string;
}

export const ARCH_3D_NODES: Arch3DNodeDef[] = [
  {
    id: 'input',
    label: 'User Input',
    short: 'INPUT',
    layer: 'Multimodal Entry',
    pos: [-4.6, 0.2, 0.2],
    accent: '#E3B058',
    summary: 'Structured requests, text prompts, or multilingual voice transcripts entering the AI boundary.',
    details: [
      'Input validation, schema normalization & language detection (EN / Tamil / Tanglish).',
      'PII/PHI masking applied before forwarding sensitive context to downstream LLMs.',
    ],
    portfolioLink: 'BSR Billing Voice/Chat UI · Adhiran Infotech',
  },
  {
    id: 'agents',
    label: 'Agents',
    short: 'AGENTS',
    layer: 'Orchestration',
    pos: [-2.1, 1.35, 0.6],
    accent: '#C58A28',
    summary: 'Supervisor-worker state machines coordinating multi-step reasoning, routing, and task decomposition.',
    details: [
      'Stateful execution DAGs with typed shared state and conditional edge routing.',
      'Deterministic step budgets and loop prevention across specialized worker nodes.',
    ],
    portfolioLink: 'Geojit Financial Services (LangGraph) · Adhiran Infotech',
  },
  {
    id: 'memory',
    label: 'Memory',
    short: 'MEMORY',
    layer: 'State & Context',
    pos: [-2.1, -1.25, -0.5],
    accent: '#B5893D',
    summary: 'Persistent session state, conversational checkpoints, and audit-linked execution history.',
    details: [
      'Relational state persistence supporting resumable Human-in-the-Loop approvals.',
      'Structured context pruning to preserve token budgets across multi-turn flows.',
    ],
    portfolioLink: 'PostgreSQL State Persistence · LangGraph Interrupts',
  },
  {
    id: 'llms',
    label: 'LLMs',
    short: 'LLMS',
    layer: 'Reasoning Core',
    pos: [0.3, 0.15, 0.9],
    accent: '#F0C878',
    summary: 'Foundation models constrained with structured JSON/Pydantic output contracts and system guardrails.',
    details: [
      'Prompt-engineered synthesis grounded strictly in retrieved evidence chunks.',
      'Multi-model experience spanning GPT-4/4o, Claude, Gemini, and Llama 3.',
    ],
    portfolioLink: 'Adhiran Infotech · Geojit · Cerner PharmNet',
  },
  {
    id: 'retrieval',
    label: 'Retrieval (RAG)',
    short: 'RAG',
    layer: 'Knowledge Layer',
    pos: [0.4, 2.05, -0.7],
    accent: '#C58A28',
    summary: 'Semantic document ingestion, chunking, dense embeddings, and metadata-scoped vector search.',
    details: [
      'PDF extraction and recursive chunking preserving provenance tags for citations.',
      'Similarity retrieval powered by Sentence Transformers and ChromaDB / FAISS.',
    ],
    portfolioLink: 'Cerner PharmNet Clinical RAG · Geojit Research',
  },
  {
    id: 'tools',
    label: 'Tools & APIs',
    short: 'TOOLS',
    layer: 'Action Execution',
    pos: [0.4, -1.85, 0.3],
    accent: '#D8A246',
    summary: 'Schema-validated external tool calls connecting agents to databases, calculations, and REST APIs.',
    details: [
      'Pandas quantitative calculations, SQL lookups, and FastAPI webhook execution.',
      'Deterministic error-recovery loops when downstream tools return malformed outputs.',
    ],
    portfolioLink: 'FastAPI Microservices · Pandas Analytics · Target',
  },
  {
    id: 'guardrails',
    label: 'Guardrails',
    short: 'SAFETY',
    layer: 'Compliance & HITL',
    pos: [2.75, 0.2, -0.1],
    accent: '#E3B058',
    summary: 'Legal/compliance policy gates, PII/PHI redaction, audit logging, and Human-in-the-Loop sign-off.',
    details: [
      'Mandatory advisor review (FinTech) and clinician escalation (Healthcare) gates.',
      'Structured audit trails capturing AI proposals, policy checks, and human decisions.',
    ],
    portfolioLink: 'Adhiran Infotech · Geojit HITL · Cerner Escalation',
  },
  {
    id: 'output',
    label: 'Verified Output',
    short: 'OUTPUT',
    layer: 'Delivery',
    pos: [4.75, 0.2, 0.15],
    accent: '#F7F6F2',
    summary: 'Validated, grounded, and auditable responses delivered cleanly to end users or downstream systems.',
    details: [
      'Conforms to Pydantic/JSON contracts and required statutory/clinical disclosures.',
      'Every high-stakes decision remains traceable back to source context and approver.',
    ],
    portfolioLink: 'Production APIs & Human-Reviewed Workflows',
  },
];

export const ARCH_3D_EDGES: Array<[string, string]> = [
  ['input', 'agents'],
  ['input', 'memory'],
  ['agents', 'llms'],
  ['agents', 'retrieval'],
  ['memory', 'agents'],
  ['memory', 'llms'],
  ['retrieval', 'llms'],
  ['llms', 'tools'],
  ['tools', 'memory'],
  ['llms', 'guardrails'],
  ['tools', 'guardrails'],
  ['guardrails', 'output'],
];

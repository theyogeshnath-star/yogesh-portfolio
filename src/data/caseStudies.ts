export interface ArchNode {
  id: string;
  label: string;
  layer: string;
  x: number;
  y: number;
  width?: number;
  verified: boolean;
  summary: string;
  details: string[];
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
}

export interface CaseStudyScreenshot {
  src: string;
  alt: string;
  caption: string;
  aspect?: 'wide' | 'portrait' | 'square';
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  slug: string;
  group: 'independent' | 'enterprise';
  classification: string;
  title: string;
  subtitle: string;
  organization: string;
  domain: string;
  period: string;
  status: string;
  liveUrl?: string;
  summary: string;
  coverImage?: string;
  coverAlt?: string;
  coreCapabilities: string[];
  supportingStack: string[];
  tags: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  approach: string;
  implementationHighlights: string[];
  reliabilityControls: string[];
  verifiedOutcomes: string[];
  limitationsAndEvidence: {
    verifiedFrom: string;
    notes: string[];
    pendingSourceVerification?: string[];
  };
  screenshots: CaseStudyScreenshot[];
  architecture: {
    title: string;
    subtitle: string;
    nodes: ArchNode[];
    edges: ArchEdge[];
  };
}

export const SELECTED_PROJECTS: CaseStudy[] = [
  {
    id: 'bsr-billing',
    slug: 'bsr-billing',
    group: 'independent',
    classification: 'Independent Engineering Project',
    title: 'BSR Billing — Intelligent Business Automation',
    subtitle: 'GST tax invoice workspace with multilingual voice & chat AI assistant (English, Tamil, Tanglish).',
    organization: 'BSR Agency (Sera Billing App)',
    domain: 'Business Automation · Voice & Conversational AI',
    period: 'Live Production Deployment',
    status: 'Production UI Verified',
    liveUrl: 'https://bsr-agency-billing-app.netlify.app/',
    summary:
      'An authentication-protected GST billing application combining a deterministic split-pane manual invoice builder, live tax preview, master customer/product directories, and a multilingual voice/chat AI Assistant modal supporting English, Tamil, and Tanglish.',
    coverImage: '/assets/projects/bsr/workspace-redacted.png',
    coverAlt: 'BSR Agency Billing split-pane tax invoice workspace with live preview (sensitive business details redacted)',
    coreCapabilities: [
      'Dual-mode manual + conversational billing workflow',
      'Multilingual voice & chat interface (EN · தமிழ் · Tanglish)',
      'Deterministic GST tax & half-up rounding rules',
      'Master data & HSN validation gating PDF export',
      'Explicit external AI toggle for privacy control',
      'Authentication-protected workspace & redaction',
    ],
    supportingStack: ['React', 'Vite', 'REST API', 'Plus Jakarta Sans', 'Netlify'],
    tags: ['React', 'Vite', 'Multilingual Voice UI', 'GST Billing', 'Netlify', 'REST API'],
    metrics: [
      { label: 'Voice Languages', value: 'Auto · Tanglish · தமிழ் · EN' },
      { label: 'GST Modes', value: 'CGST/SGST · IGST 5–28%' },
      { label: 'Master Data', value: '7 Customers · 7 Products' },
      { label: 'Evidence Scope', value: 'Live Authenticated UI' },
    ],
    problem:
      'Small trading agencies generate recurring GST tax invoices where manual data entry across customer addresses, GSTINs, HSN codes, unit quantities, tax splits, and amount-in-words formatting is error-prone and time-consuming.',
    approach:
      'Paired a deterministic 13-step split-pane manual billing workspace (with real-time invoice preview and inline validation) alongside a modal AI Assistant supporting both typed commands and hands-free Live Voice interaction across English, Tamil, and Tanglish.',
    implementationHighlights: [
      'Split-pane billing workflow (steps 1–13) covering auto-incrementing invoice number, date, customer selector, address/GSTIN edits, product HSN lookup, quantity, price, GST calculation, and transport metadata.',
      'Real-time right-hand TAX INVOICE preview updating live as fields change, including line-item table, tax breakdown, amount in words, signature asset endpoint (/api/company/signature), and half-up rounding rules (3 decimals tax, 2 decimals grand total).',
      'Multimodal AI Assistant modal with status indicator, voice recognition language selector (Auto, Tanglish, தமிழ், English), mute toggle, Google AI toggle (OFF by default in inspected session), quick actions (Create a bill, Find previous bill, Customer/Product details, Sales summary, How to use the app), editable transcript box, dictation button, and Start Live Voice mode.',
      'Full master data management modals for Customers (search, edit, delete, add) and Products (HSN code management, edit, deactivate, add) plus searchable Invoice History with date-range filters and Edit/Duplicate/PDF/Delete actions.',
      'Deployed as a React + Vite single-page application on Netlify with Plus Jakarta Sans typography and zero runtime console errors observed during inspection.',
    ],
    reliabilityControls: [
      'Mandatory customer name and address validation gates PDF download until required invoice fields are completed.',
      'Explicit Google AI toggle lets operators keep the assistant off external AI processing when desired.',
      'Read-only HSN code display linked to product master records reduces tax-code drift across invoices.',
      'Deterministic half-up rounding policy documented directly on the invoice preview.',
      'Authentication-protected workspace with Sign out controls; GSTIN and street address redacted in all public portfolio screenshots.',
    ],
    verifiedOutcomes: [
      '6 saved tax invoice records, 7 customer profiles, and 7 active products verified live inside the authenticated workspace.',
      'Zero console errors during read-only inspection of dashboard, manual billing, AI Assistant modal, customers, products, and invoice history.',
      'Clean mobile/desktop React + Vite bundle deployed live on Netlify.',
    ],
    limitationsAndEvidence: {
      verifiedFrom: 'Read-only inspection of the authenticated live deployment (bsr-agency-billing-app.netlify.app).',
      notes: [
        'GSTIN and street address on the live preview header were redacted prior to publishing the screenshot.',
        'A minor UI badge overlap ("Powered by Netlify" floating badge) and tight spacing on the Live preview header were observed on the default viewport.',
        'No monitoring or observability dashboard tab was exposed inside the deployed application UI.',
        '29 minor accessibility hints were logged in Chrome DevTools for form fields missing id/name attributes.',
      ],
      pendingSourceVerification: [
        'Exact LLM model version and provider SDK configuration (no model name is shown in the UI).',
        'Voice transcription/Live Voice backend pipeline and whether RAG or embedding models are used.',
        'Database engine, idempotency keys, concurrency locking, and automated test suite results.',
      ],
    },
    screenshots: [
      {
        src: '/assets/projects/bsr/workspace-redacted.png',
        alt: 'BSR Agency Billing split-pane tax invoice workspace with live preview',
        caption: 'Split-pane manual billing workspace (steps 1–13) paired with a live TAX INVOICE preview. Business GSTIN and street address redacted for public display.',
        aspect: 'wide',
        featured: true,
      },
      {
        src: '/assets/projects/bsr/ai-assistant-modal.png',
        alt: 'BSR Agency AI Assistant modal with English, Tamil, and Tanglish voice controls',
        caption: 'Multilingual AI Assistant modal supporting Auto, Tanglish, தமிழ், and English with Google AI toggle, quick actions, dictation, and Start Live Voice mode.',
        aspect: 'wide',
      },
    ],
    architecture: {
      title: 'BSR Billing — Observed Runtime Architecture',
      subtitle: 'Strictly maps verified deployed UI modules & API boundary; internal backend implementation pending source access.',
      nodes: [
        {
          id: 'auth',
          label: 'Auth Gate',
          layer: 'Access Control',
          x: 60,
          y: 130,
          verified: true,
          summary: 'Authentication-protected workspace entry with Sign out controls.',
          details: ['Guards invoice history, customer directory, and product catalog.', 'No credentials, tokens, or cookies extracted during audit.'],
        },
        {
          id: 'manual',
          label: 'Manual Billing UI',
          layer: 'React + Vite SPA',
          x: 260,
          y: 65,
          verified: true,
          summary: '13-step split-pane form driving deterministic GST tax calculations.',
          details: ['Supports CGST 2.5% + SGST 2.5% and IGST 5/12/18/28%.', 'Blocks PDF download until customer name and address are valid.'],
        },
        {
          id: 'assistant',
          label: 'AI Assistant Modal',
          layer: 'Voice & Chat UI',
          x: 260,
          y: 195,
          verified: true,
          summary: 'Multilingual voice/chat assistant for English, Tamil, and Tanglish.',
          details: ['Language modes: Auto, Tanglish, தமிழ், English.', 'Includes Google AI toggle, dictation, Start Live Voice, and 6 quick actions.'],
        },
        {
          id: 'preview',
          label: 'Live Tax Preview',
          layer: 'Client State',
          x: 490,
          y: 65,
          verified: true,
          summary: 'Real-time TAX INVOICE preview with half-up rounding and PDF export.',
          details: ['Tax rounded half-up to 3 decimals; grand total to 2 decimals.', 'Loads signature image from /api/company/signature.'],
        },
        {
          id: 'master',
          label: 'Master Data & History',
          layer: 'API Endpoints',
          x: 490,
          y: 195,
          verified: true,
          summary: 'Customers (7), Products with HSN (7), and Invoice History (6).',
          details: ['Searchable tables with Edit, Duplicate, PDF, Deactivate, and Delete actions.', 'Date-range filtering on saved invoices.'],
        },
        {
          id: 'backend',
          label: 'AI / DB Backend',
          layer: 'Source Pending',
          x: 710,
          y: 130,
          verified: false,
          summary: 'Unverified internal backend (source repository outside workspace access).',
          details: ['Exact LLM model ID, voice pipeline, and database schema are intentionally NOT claimed without source review.', 'Observability/monitoring dashboard was not exposed in the deployed UI.'],
        },
      ],
      edges: [
        { from: 'auth', to: 'manual' },
        { from: 'auth', to: 'assistant' },
        { from: 'manual', to: 'preview', label: 'Live state' },
        { from: 'manual', to: 'master', label: 'HSN / Party' },
        { from: 'assistant', to: 'master', label: 'Quick actions' },
        { from: 'assistant', to: 'backend', label: 'Toggle ON' },
        { from: 'master', to: 'backend' },
      ],
    },
  },
  {
    id: 'thuli-aroma',
    slug: 'thuli-aroma',
    group: 'independent',
    classification: 'Independent Engineering Project',
    title: 'THULI — Authentic Aroma',
    subtitle: 'End-to-end editorial D2C commerce platform celebrating 27-botanical Tamil hair care.',
    organization: 'Brewrich Trading · thuli.online',
    domain: 'Digital Commerce · Motion & Frontend Architecture',
    period: 'Live Production Deployment',
    status: 'Production Verified',
    liveUrl: 'https://thuli.online/',
    summary:
      'A high-craft digital commerce storefront built for Authentic Aroma Hair Growth Oil — pairing editorial art direction, animated botanical storytelling, Paati character illustrations, responsive multi-tier pack selection, guest checkout with Cashfree Payments, and parcel tracking.',
    coverImage: '/assets/projects/thuli/hero-desktop.png',
    coverAlt: 'THULI Authentic Aroma hero section featuring matte-black 100 ml bottles and botanical ingredients over bold red typography',
    coreCapabilities: [
      'End-to-end D2C digital commerce architecture',
      'Multi-tier launch pack & GST-inclusive pricing logic',
      'Prepaid checkout & payment integration flow',
      'Cinematic motion & editorial brand storytelling',
      'Responsive multi-resolution media optimization',
      'Cross-device QA & parcel tracking workflow',
    ],
    supportingStack: ['React', 'Vite', 'WebP (320w–1400w)', 'Cashfree Payments', 'Cloudflare Insights'],
    tags: ['React', 'Vite', 'Responsive WebP', 'Cashfree Payments', 'Motion Design', 'Cloudflare'],
    metrics: [
      { label: 'Launch Packs', value: '₹250 · ₹489 · ₹699' },
      { label: 'Payment Gateway', value: 'Cashfree (Prepaid)' },
      { label: 'Botanicals Shown', value: '25 Disclosed + 2 Prop.' },
      { label: 'Responsive Media', value: '320–1400w WebP' },
    ],
    problem:
      'Launching a regional D2C heritage brand required standing out from generic storefront templates while keeping product discovery, combo pricing, Tamil Nadu shipping rules, prepaid checkout, and parcel tracking effortless on mobile.',
    approach:
      'Engineered a custom Vite + React single-page storefront combining high-impact visual storytelling (hero campaign, low-angle editorial woman portrait, 27-botanical showcase, and Paati mascot) with crisp commerce flows and responsive multi-resolution WebP media.',
    implementationHighlights: [
      'Floating pill navigation across Home, Shop, Combos, Our story, Track parcel, and live Bag counter.',
      'Signature hero on desktop plus an animated golden oil-pouring hero composition specifically tailored for mobile viewports (390×844).',
      'Editorial low-angle campaign section preserving original camera framing of a Tamil woman holding the 100 ml bottle, paired with diagonal marquee ribbons.',
      'Interactive 25-disclosed botanicals carousel with Tamil & English names and expandable full list, plus free-comb ritual cards and verified Google store trust band.',
      'Three-tier launch catalog (Thodakkam 1×100 ml ₹250, Anbu Duo 2×100 ml ₹489, Nalam Trio 3×100 ml ₹699) with consistent comb-count calculation and Tamil Nadu shipping (₹60/parcel, inclusive of 5% GST).',
      'Full multi-route commerce experience: /product/authentic-aroma (6-slide gallery + accordions), /combos, /cart, 3-step guest /checkout powered by Cashfree Payments (UPI, cards, net banking; prepaid only), and /track parcel lookup.',
    ],
    reliabilityControls: [
      'Responsive WebP image sizing (-320w, -480w, -800w, -1400w) served from thuli.online for fast mobile rendering.',
      'Prepaid-only Cashfree Payments integration with clear 5% GST-inclusive pricing breakdown before payment.',
      'Strict read-only inspection confirmed no fake orders, payments, or customer data mutations were triggered.',
      'Explicitly logged a real production edge case: stale open tabs can encounter a dynamic chunk fetch error after a fresh deploy replaces hashed module filenames (resolved cleanly by hard reload).',
    ],
    verifiedOutcomes: [
      'Complete D2C storefront live at https://thuli.online with Cloudflare Insights telemetry.',
      'Verified across desktop (1440px+) and mobile (390×844) layouts with zero errors after hard reload.',
      'End-to-end navigation verified across Home, Product Detail, Combos, Cart, Checkout, and Parcel Tracking.',
    ],
    limitationsAndEvidence: {
      verifiedFrom: 'Read-only inspection of the live production deployment at https://thuli.online (desktop + 390×844 mobile).',
      notes: [
        'No real order or payment was submitted; checkout inspection stopped at the Delivery step.',
        'Mobile hero CTAs sit slightly below the initial fold under the animated oil-pouring visual on 390×844 screens.',
        'Client-side navigation from a pre-existing stale tab triggered a dynamic import chunk mismatch after deployment, highlighting the value of chunk-reload error boundaries.',
        'Admin and reviewer interfaces were not publicly accessible and are not claimed here.',
      ],
      pendingSourceVerification: [
        'Backend order-management API, webhook signature verification, and database schema (source repository outside workspace access).',
      ],
    },
    screenshots: [
      {
        src: '/assets/projects/thuli/hero-desktop.png',
        alt: 'THULI Authentic Aroma desktop hero section with bottles and botanicals',
        caption: 'Desktop hero: full-bleed red canvas with oversized white display typography, 4 matte-black 100 ml bottles, coconut, amla, hibiscus, and curry leaves.',
        aspect: 'wide',
        featured: true,
      },
      {
        src: '/assets/projects/thuli/campaign-woman.png',
        alt: 'Low-angle editorial portrait of Tamil woman holding the THULI Authentic Aroma bottle',
        caption: 'Campaign editorial band preserving the original low-angle camera composition of the woman presenting the 100 ml bottle with diagonal marquee ribbons.',
        aspect: 'wide',
      },
      {
        src: '/assets/projects/thuli/hero-mobile.png',
        alt: 'THULI Authentic Aroma mobile hero with animated golden oil pour at 390x844',
        caption: 'Mobile hero (390×844) featuring the animated golden oil-pouring composition directly from the 4 bottles.',
        aspect: 'portrait',
      },
      {
        src: '/assets/projects/thuli/botanicals.png',
        alt: 'THULI botanicals carousel displaying disclosed Tamil and English ingredients',
        caption: 'Scrollable botanicals showcase displaying 25 disclosed ingredients (plus 2 proprietary) with Tamil & English naming.',
        aspect: 'wide',
      },
      {
        src: '/assets/projects/thuli/ritual-comb.png',
        alt: 'Free comb applicator and 3-step scalp ritual lifestyle photography',
        caption: 'Free comb applicator visual paired with 3 warm lifestyle ritual cards explaining everyday scalp application.',
        aspect: 'wide',
      },
      {
        src: '/assets/projects/thuli/paati-dispatch.png',
        alt: 'Paati character storytelling and Tamil Nadu parcel dispatch illustration',
        caption: 'Brand storytelling featuring the illustrated Paati mascot and the Tamil Nadu parcel dispatch banner.',
        aspect: 'wide',
      },
      {
        src: '/assets/projects/thuli/product-detail.png',
        alt: 'THULI Authentic Aroma product detail page with pack selector and 6-slide gallery',
        caption: 'Product detail page (/product/authentic-aroma) with 6-slide gallery, launch pack selector, quantity control, and expandable ingredient/policy accordions.',
        aspect: 'wide',
      },
      {
        src: '/assets/projects/thuli/checkout.png',
        alt: 'THULI guest checkout page with order summary and GST-inclusive total',
        caption: '3-step guest checkout (/checkout) showing Tamil Nadu delivery fields, ₹60 shipping, 5% GST-inclusive total, and Cashfree Payments integration.',
        aspect: 'wide',
      },
    ],
    architecture: {
      title: 'THULI — Verified Storefront & Commerce Flow',
      subtitle: 'Observed production SPA architecture, responsive asset delivery, and checkout pipeline.',
      nodes: [
        {
          id: 'edge',
          label: 'Cloudflare Edge',
          layer: 'CDN & Insights',
          x: 60,
          y: 130,
          verified: true,
          summary: 'Serves hashed Vite SPA bundles and responsive WebP photography from thuli.online.',
          details: ['WebP variants: -320w, -480w, -800w, -1400w.', 'Cloudflare Insights beacon active on production.'],
        },
        {
          id: 'story',
          label: 'Editorial Storefront',
          layer: 'React + Vite SPA',
          x: 260,
          y: 65,
          verified: true,
          summary: 'Hero, woman campaign band, botanicals carousel, comb ritual, and Paati storytelling.',
          details: ['Dedicated mobile golden oil-pouring hero.', 'Verified store rating & policy routes (/our-story, /shipping, /refunds).'],
        },
        {
          id: 'catalog',
          label: 'Product & Combos',
          layer: '/product · /combos',
          x: 260,
          y: 195,
          verified: true,
          summary: '6-slide gallery and 3-tier launch pack comparison with comb count logic.',
          details: ['Thodakkam ₹250 · Anbu Duo ₹489 · Nalam Trio ₹699.', 'Expandable product, ingredient, usage & safety accordions.'],
        },
        {
          id: 'cart',
          label: 'Cart & Pricing',
          layer: '/cart',
          x: 490,
          y: 65,
          verified: true,
          summary: 'Computes bottle count, free combs, Tamil Nadu shipping (₹60), and 5% GST-inclusive total.',
          details: ['Live Bag counter pill persists across routes.', 'Clear single-screen checkout summary before payment.'],
        },
        {
          id: 'checkout',
          label: 'Guest Checkout',
          layer: 'Cashfree Payments',
          x: 490,
          y: 195,
          verified: true,
          summary: '3-step guest flow (Bag → Delivery → Payment) with prepaid Cashfree integration.',
          details: ['Supports Google Pay, PhonePe, Paytm, UPI, Visa, Mastercard, RuPay, Net Banking.', 'No COD; inspection halted prior to submission.'],
        },
        {
          id: 'track',
          label: 'Parcel Tracking',
          layer: '/track',
          x: 710,
          y: 130,
          verified: true,
          summary: 'Customer lookup by Order Number or Courier Tracking ID.',
          details: ['Includes decorative Paati dispatch scooter illustration.', 'Read-only check; no fake IDs submitted.'],
        },
      ],
      edges: [
        { from: 'edge', to: 'story' },
        { from: 'edge', to: 'catalog' },
        { from: 'story', to: 'catalog', label: 'Shop / Combos' },
        { from: 'catalog', to: 'cart', label: 'Add to bag' },
        { from: 'cart', to: 'checkout', label: '₹310 sample' },
        { from: 'checkout', to: 'track', label: 'Order ID' },
      ],
    },
  },
];

export const ENTERPRISE_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'geojit-wealth',
    slug: 'geojit-wealth',
    group: 'enterprise',
    classification: 'Enterprise Experience · FinTech',
    title: 'Multi-Agent Wealth Management & Advisory Platform',
    subtitle: 'Supervisor-worker LangGraph orchestration with RAG grounding and mandatory advisor HITL sign-off.',
    organization: 'Geojit Financial Services Ltd.',
    domain: 'FinTech / Wealth Management',
    period: 'Jan 2026 – July 2026',
    status: 'Enterprise Delivery (7 Months)',
    summary:
      'Designed a supervisor-based multi-agent architecture in LangGraph coordinating financial research, portfolio analysis, and customer risk profiling — paired with ChromaDB RAG pipelines and mandatory Human-in-the-Loop advisor review.',
    coreCapabilities: [
      'Supervisor-worker multi-agent orchestration',
      'Human-in-the-Loop advisor approval checkpoints',
      'Enterprise RAG over internal financial research',
      'Structured output validation & prompt evaluation',
      'FastAPI workflow integration & state persistence',
    ],
    supportingStack: ['Python', 'LangGraph', 'LangChain', 'GPT-4o', 'ChromaDB', 'Sentence Transformers', 'FastAPI', 'PostgreSQL', 'Pandas', 'AWS EC2', 'S3', 'Docker'],
    tags: ['LangGraph', 'LangChain', 'GPT-4o', 'ChromaDB', 'Sentence Transformers', 'FastAPI', 'PostgreSQL', 'AWS'],
    metrics: [
      { label: 'Orchestration', value: 'LangGraph Supervisor' },
      { label: 'Governance', value: 'Advisor HITL Gate' },
      { label: 'Retrieval', value: 'ChromaDB + Embeddings' },
      { label: 'Runtime', value: 'FastAPI · Docker · EC2' },
    ],
    problem:
      'Financial advisors needed to synthesize portfolio variance, customer risk profiles, and internal research whitepapers across diverse client accounts while maintaining strict compliance and human sign-off before recommendations reached clients.',
    approach:
      'Decomposed advisory queries via a central LangGraph Supervisor into specialized worker agents (Portfolio Analysis using Pandas, Customer Profiling, and Financial Research RAG over ChromaDB), pausing execution at an explicit Human-in-the-Loop checkpoint for advisor approval.',
    implementationHighlights: [
      'Designed typed supervisor-worker state graphs in LangGraph coordinating research, portfolio math, and profiling.',
      'Built RAG retrieval pipelines using LangChain, Sentence Transformers, and ChromaDB over internal financial documents.',
      'Developed FastAPI services connecting agent workflows to internal wealth applications and PostgreSQL persistence.',
      'Enforced structured outputs and validation templates to keep synthesized advisor briefings consistent.',
    ],
    reliabilityControls: [
      'Mandatory Human-in-the-Loop (HITL) interrupt checkpoint before investment-related insights are finalized.',
      'Structured output validation and prompt evaluation workflows to test agent routing and response consistency.',
      'PostgreSQL state and audit persistence across workflow runs.',
    ],
    verifiedOutcomes: [
      'Structured multi-agent wealth advisory workflows into specialized, coordinated graph nodes.',
      'Improved advisor access to internal financial research via semantic retrieval.',
      'Embedded mandatory human review checkpoints for responsible AI usage in wealth management.',
    ],
    limitationsAndEvidence: {
      verifiedFrom: 'Verified employment resume and existing portfolio records (no confidential employer code or screenshots disclosed).',
      notes: [
        'Proprietary source code, internal data, and restricted enterprise screenshots are intentionally excluded.',
      ],
    },
    screenshots: [],
    architecture: {
      title: 'LangGraph Supervisor-Worker Topology',
      subtitle: 'Enterprise wealth advisory orchestration with RAG grounding and mandatory advisor sign-off.',
      nodes: [
        {
          id: 'api',
          label: 'FastAPI Gateway',
          layer: 'Service Entry',
          x: 60,
          y: 130,
          verified: true,
          summary: 'Receives advisor portfolio review queries from internal wealth tools.',
          details: ['Validates request payloads before invoking the LangGraph state machine.'],
        },
        {
          id: 'sup',
          label: 'Supervisor Agent',
          layer: 'LangGraph StateGraph',
          x: 260,
          y: 130,
          verified: true,
          summary: 'Decomposes query intent and routes tasks to specialized worker agents.',
          details: ['Maintains typed shared state across worker executions.'],
        },
        {
          id: 'rag',
          label: 'Research RAG Agent',
          layer: 'ChromaDB',
          x: 490,
          y: 55,
          verified: true,
          summary: 'Retrieves relevant internal financial whitepapers and guidelines.',
          details: ['Uses Sentence Transformers embeddings stored in ChromaDB.'],
        },
        {
          id: 'quant',
          label: 'Portfolio & Profile',
          layer: 'Pandas · SQL',
          x: 490,
          y: 205,
          verified: true,
          summary: 'Analyzes portfolio distributions and customer risk profile parameters.',
          details: ['Combines quantitative Pandas calculations with PostgreSQL client context.'],
        },
        {
          id: 'hitl',
          label: 'Advisor HITL Gate',
          layer: 'Mandatory Approval',
          x: 710,
          y: 130,
          verified: true,
          summary: 'Halts workflow until an authorized financial advisor reviews and signs off.',
          details: ['Preserves audit trail of AI draft insights and advisor decisions.'],
        },
      ],
      edges: [
        { from: 'api', to: 'sup' },
        { from: 'sup', to: 'rag', label: 'Docs' },
        { from: 'sup', to: 'quant', label: 'Metrics' },
        { from: 'rag', to: 'hitl' },
        { from: 'quant', to: 'hitl' },
      ],
    },
  },
  {
    id: 'cerner-rag',
    slug: 'cerner-rag',
    group: 'enterprise',
    classification: 'Enterprise Experience · Digital Healthcare',
    title: 'Clinical Virtual Healthcare Assistant (RAG)',
    subtitle: 'Grounded medical document retrieval with automated clinician escalation for sensitive queries.',
    organization: 'Marax Technologies Private Ltd · Client: Cerner PharmNet',
    domain: 'Digital Healthcare',
    period: 'May 2024 – December 2025',
    status: 'Enterprise Delivery (1 Year 8 Months)',
    summary:
      'Built an end-to-end clinical RAG assistant that ingests approved medical PDFs, indexes semantic chunks in ChromaDB, constrains GPT-4 responses strictly to retrieved clinical sources, and escalates sensitive medication queries to licensed clinicians.',
    coreCapabilities: [
      'End-to-end clinical RAG ingestion & chunking pipeline',
      'Metadata-tagged semantic retrieval over approved PDFs',
      'Context-grounded response synthesis controls',
      'Automated clinician escalation for sensitive queries',
      'Retrieval evaluation & response validation',
    ],
    supportingStack: ['Python', 'LangChain', 'GPT-4', 'Hugging Face', 'Sentence Transformers', 'ChromaDB', 'FastAPI', 'PostgreSQL', 'Pandas', 'AWS S3', 'EC2', 'Docker'],
    tags: ['RAG', 'LangChain', 'GPT-4', 'ChromaDB', 'Sentence Transformers', 'Hugging Face', 'FastAPI', 'AWS'],
    metrics: [
      { label: 'Pipeline', value: 'Clinical RAG' },
      { label: 'Embeddings', value: 'Sentence Transformers' },
      { label: 'Vector Store', value: 'ChromaDB' },
      { label: 'Safety Gate', value: 'Clinician Escalation' },
    ],
    problem:
      'Patients and support staff struggled to navigate lengthy pharmacy handbooks and clinical PDFs with keyword search, while ungrounded generative responses posed unacceptable accuracy risks for healthcare questions.',
    approach:
      'Engineered an ingestion and chunking pipeline with metadata tagging, dense semantic indexing in ChromaDB, context-bound GPT-4 prompting, and deterministic validation/escalation workflows for high-risk medication inquiries.',
    implementationHighlights: [
      'Built automated PDF extraction, text cleaning, chunking, and metadata management pipelines.',
      'Generated semantic embeddings using Sentence Transformers and indexed collections in ChromaDB.',
      'Integrated GPT-4 strictly with retrieved approved passages to curb unsupported answers.',
      'Exposed conversational and retrieval endpoints via FastAPI services deployed with Docker on AWS EC2/S3.',
    ],
    reliabilityControls: [
      'Strict contextual grounding constraints inside clinical system prompts.',
      'Response validation and automated escalation routing sensitive medication and clinical queries to healthcare professionals.',
      'Iterative retrieval testing, debugging, and response evaluation.',
    ],
    verifiedOutcomes: [
      'Established a complete end-to-end RAG pipeline over approved clinical repositories.',
      'Improved accessibility of verified healthcare information through semantic conversational search.',
      'Put validation and escalation paths in place for sensitive medication edge cases.',
    ],
    limitationsAndEvidence: {
      verifiedFrom: 'Verified employment resume and existing portfolio records (no confidential clinical data or screenshots disclosed).',
      notes: [
        'HIPAA/client confidentiality strictly observed; no patient data, source code, or internal screenshots included.',
      ],
    },
    screenshots: [],
    architecture: {
      title: 'Clinical RAG Ingestion & Escalation Pipeline',
      subtitle: 'Grounded retrieval from approved medical repositories with deterministic clinician escalation.',
      nodes: [
        {
          id: 'ingest',
          label: 'PDF Ingestion',
          layer: 'Chunking & Metadata',
          x: 60,
          y: 130,
          verified: true,
          summary: 'Extracts, cleans, chunks, and tags approved medical PDFs.',
          details: ['Preserves source provenance metadata for citation checks.'],
        },
        {
          id: 'index',
          label: 'ChromaDB Index',
          layer: 'Sentence Transformers',
          x: 260,
          y: 130,
          verified: true,
          summary: 'Stores dense semantic embeddings segmented by clinical domain.',
          details: ['Supports fast similarity lookup over verified documents.'],
        },
        {
          id: 'synth',
          label: 'Grounded GPT-4',
          layer: 'LangChain RAG',
          x: 490,
          y: 130,
          verified: true,
          summary: 'Generates answers constrained strictly to retrieved clinical evidence.',
          details: ['Prompt engineering suppresses unsupported extrapolations.'],
        },
        {
          id: 'esc',
          label: 'Validation & Escalation',
          layer: 'Safety Gate',
          x: 710,
          y: 130,
          verified: true,
          summary: 'Routes sensitive medication and clinical questions to authorized professionals.',
          details: ['Prevents autonomous handling of high-risk medical inquiries.'],
        },
      ],
      edges: [
        { from: 'ingest', to: 'index', label: 'Vectors' },
        { from: 'index', to: 'synth', label: 'Top-k chunks' },
        { from: 'synth', to: 'esc', label: 'Check risk' },
      ],
    },
  },
  {
    id: 'target-discovery',
    slug: 'target-discovery',
    group: 'enterprise',
    classification: 'Enterprise Experience · E-commerce AI',
    title: 'Intelligent Product Discovery & Recommendation Platform',
    subtitle: 'NLP query preprocessing, TF-IDF + Cosine Similarity matching, and personalized catalog discovery.',
    organization: 'Marax Technologies Private Ltd · Client: Target',
    domain: 'E-commerce / Retail AI',
    period: 'July 2022 – April 2024',
    status: 'Enterprise Delivery (1 Year 10 Months)',
    summary:
      'Built Python-based NLP and similarity-matching workflows using Pandas, NumPy, Scikit-learn, TF-IDF, and Cosine Similarity to improve retail search relevance and deliver personalized recommendations through FastAPI REST APIs.',
    coreCapabilities: [
      'NLP query-to-catalog attribute normalization',
      'Similarity-based product matching & ranking',
      'High-volume catalog & interaction data pipelines',
      'API integration into production e-commerce services',
      'Offline data validation & recommendation testing',
    ],
    supportingStack: ['Python', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'TF-IDF', 'Cosine Similarity', 'FastAPI', 'PostgreSQL', 'MySQL', 'Jupyter Notebook'],
    tags: ['Python', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'TF-IDF', 'Cosine Similarity', 'FastAPI'],
    metrics: [
      { label: 'Matching', value: 'TF-IDF + Cosine Sim.' },
      { label: 'Data Stack', value: 'Pandas · NumPy · SQL' },
      { label: 'ML Library', value: 'Scikit-learn' },
      { label: 'Delivery', value: 'FastAPI REST APIs' },
    ],
    problem:
      'Customer search phrasing frequently differed from structured retail catalog titles, causing lexical search mismatches and missed product discovery opportunities.',
    approach:
      'Combined NLP text preprocessing and attribute extraction with TF-IDF vectorization, Cosine Similarity scoring, and user browsing/preference signals served through FastAPI services.',
    implementationHighlights: [
      'Processed product catalog attributes and customer interaction records with Pandas and NumPy.',
      'Implemented NLP preprocessing to normalize search queries and product descriptions.',
      'Built TF-IDF + Cosine Similarity product matching and attribute-driven recommendation logic.',
      'Integrated AI services into internal e-commerce applications via FastAPI REST APIs with PostgreSQL/MySQL backends.',
    ],
    reliabilityControls: [
      'Data validation, offline model testing, and recommendation evaluation in Jupyter Notebooks.',
      'Collaborated with internal development and QA teams for production integration.',
    ],
    verifiedOutcomes: [
      'Delivered NLP-based similarity matching improving search relevance across catalog queries.',
      'Integrated personalized recommendation workflows into internal e-commerce APIs.',
    ],
    limitationsAndEvidence: {
      verifiedFrom: 'Verified employment resume and existing portfolio records (no confidential retailer data or screenshots disclosed).',
      notes: [
        'Proprietary catalog data, client metrics, and internal screenshots are intentionally excluded.',
      ],
    },
    screenshots: [],
    architecture: {
      title: 'Hybrid NLP Discovery & Recommendation Pipeline',
      subtitle: 'Similarity matching over product attributes paired with customer interaction signals.',
      nodes: [
        { id: 'cat', label: 'Catalog & Logs', layer: 'Pandas · SQL', x: 60, y: 130, verified: true, summary: 'Ingests product attributes and customer interaction records.', details: ['Backed by PostgreSQL and MySQL.'] },
        { id: 'nlp', label: 'NLP Preprocessing', layer: 'Text Cleaning', x: 260, y: 130, verified: true, summary: 'Normalizes search queries and extracts product attributes.', details: ['Handles query-to-title phrasing mismatches.'] },
        { id: 'vec', label: 'TF-IDF & Cosine', layer: 'Scikit-learn', x: 490, y: 130, verified: true, summary: 'Scores similarity between query vectors and catalog items.', details: ['Blends attribute match with browsing preferences.'] },
        { id: 'api', label: 'Recommendation API', layer: 'FastAPI', x: 710, y: 130, verified: true, summary: 'Serves ranked recommendations to internal e-commerce apps.', details: ['Validated with QA and internal engineering teams.'] },
      ],
      edges: [
        { from: 'cat', to: 'nlp' },
        { from: 'nlp', to: 'vec' },
        { from: 'vec', to: 'api', label: 'Ranked items' },
      ],
    },
  },
];

export const ALL_CASE_STUDIES: CaseStudy[] = [...SELECTED_PROJECTS, ...ENTERPRISE_CASE_STUDIES];

# Yogesh Nath S. — AI Engineering Portfolio

A modern, interactive professional portfolio website for **Yogesh Nath S.**, an **Agentic AI Engineer** specializing in LangGraph Multi-Agent Systems, Enterprise Retrieval-Augmented Generation (RAG), and production Large Language Model (LLM) applications.

---

## 🌟 Architecture & Core Concept

This portfolio breaks away from conventional resume templates. It is designed around an **Interactive RAG-Inspired AI System Architecture** that acts as the website's primary visual and navigation system:

- **Central Orchestration Hub:** Features Yogesh's verified profile portrait, dynamic system status, and "Human-in-the-Loop" orchestration philosophy.
- **8 Interconnected System Nodes:**
  1. `01 / PROFILE` — **About Me** (Biography, specializations, professional metrics)
  2. `02 / CAREER` — **Experience** (Geojit, Marax-Cerner, Marax-Target)
  3. `03 / BUILT` — **Projects** (Interactive case studies: Problem, Solution, Architecture, Contributions, Results)
  4. `04 / KNOWLEDGE` — **RAG & LLM Engineering** (4-stage pipeline: Ingestion, Embeddings/ChromaDB, Grounding, Escalation)
  5. `05 / ORCHESTRATION` — **Agentic AI** (LangGraph Supervisor-Worker topology, tool calling, and HITL gates)
  6. `06 / ACADEMY` — **Academy & Certifications** (Accredited credentials, verification links)
  7. `07 / TOOLCHAIN` — **Tech Stack** (Categorized skill matrices with proficiency tags)
  8. `08 / CONNECT` — **Contact & Resume** (Direct email copy, LinkedIn, and printable resume)
- **Active Data Wires & Laser Pulses:** Animated SVG data connections travel between nodes and the central hub with glowing light pulses.
- **Seamless Synchronized Navigation:** Clicking any node smoothly glides to its dedicated section, with bi-directional ScrollSpy synchronization.

---

## 📁 Data-Driven Architecture (Future Content Management)

**The UI and content are completely separated.** You never have to edit React components or HTML to update your credentials or add projects. All sections read their data from structured JSON files in `/src/data/` (mirrored in `/public/data/` for static assets):

```
/public
  /assets
    /profile         # Profile portraits (yogesh-nath.jpg)
    /certifications  # Certificate images & badges
    /projects        # Architecture diagrams & screenshots
    /resume          # Official resume files
  /data              # Static JSON endpoints
    profile.json
    experience.json
    projects.json
    certifications.json
    skills.json
    rag_engineering.json
    agentic_ai.json
    education.json

/src
  /data              # Bundled TypeScript-typed JSON data
  /components        # Modular UI components
  /types             # TypeScript type contracts
```

---

## 🛠️ Step-by-Step: Adding New Content

### 1. Adding a Certification
Open `src/data/certifications.json` (and `public/data/certifications.json`) and append your new credential:

```json
{
  "id": "aws-ai-practitioner",
  "name": "AWS Certified AI Practitioner",
  "issuer": "Amazon Web Services",
  "issueDate": "2026",
  "credentialId": "AWS-AIP-998822",
  "verifyUrl": "https://aws.amazon.com/verification",
  "certificateAsset": "/assets/certifications/aws_ai.png",
  "skills": ["AWS Bedrock", "SageMaker", "Cloud AI", "Model Security"],
  "description": "Validation of enterprise generative AI services, foundational model selection, and secure AI system deployment."
}
```
*The website automatically renders the new certification card with matching design and verification link.*

### 2. Adding a New Project Case Study
Open `src/data/projects.json` (and `public/data/projects.json`) and append:

```json
{
  "id": "new-autonomous-agent",
  "title": "Autonomous Enterprise Knowledge Agent",
  "shortTitle": "Enterprise Agent",
  "organization": "Independent / Client",
  "domain": "FinTech / Enterprise AI",
  "timeline": "Aug 2026 – Present",
  "featured": true,
  "badge": "LangGraph StateGraph",
  "category": "Agentic AI",
  "summary": "Short executive summary of the system.",
  "businessProblem": "Description of the operational challenge.",
  "solution": "Technical solution designed.",
  "architecture": "Architecture blueprint and data flow details.",
  "technologies": ["Python", "LangGraph", "ChromaDB", "FastAPI"],
  "myContribution": [
    "Key responsibility or implementation 1",
    "Key responsibility or implementation 2"
  ],
  "resultsAndValue": [
    "Quantified outcome or business impact 1",
    "Quantified outcome or business impact 2"
  ],
  "keyMetrics": [
    { "label": "Latency", "value": "< 200ms" },
    { "label": "Recall", "value": "99.4%" }
  ]
}
```

### 3. Updating Profile or Photo
- **Photo:** Replace `/public/assets/profile/yogesh-nath.jpg` with your new image.
- **Bio/Contact:** Edit `/src/data/profile.json` (email, phone, LinkedIn, summary).

---

## 💻 Local Development Instructions

### Prerequisites
- Node.js (v18, v20, or v22 LTS recommended)
- npm or pnpm

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` (or the port displayed in your terminal).

### 3. Build for Production
```bash
npm run build
```
Generates an optimized static bundle in the `/dist` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🚀 Cloudflare Pages Deployment Guide

This website is a 100% static React single-page application and is optimized for zero-cost, high-speed global hosting on **Cloudflare Pages**.

### Method 1: Git-Connected Automated Deployment (Recommended)
1. Push your repository to GitHub or GitLab.
2. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository (`yogesh-portfolio`).
4. Configure the build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version (Environment variable):** Add `NODE_VERSION` = `20`
5. Click **Save and Deploy**. Cloudflare will build and publish your site with automated HTTPS, free global CDN, and automatic branch previews on every commit.

### Method 2: Direct Wrangler CLI Deployment
If you prefer deploying directly from your terminal:
```bash
npm run build
npx wrangler pages deploy dist --project-name=yogesh-portfolio
```

---

## 📄 License & Attribution
Designed and built for **Yogesh Nath S.**  
All professional experience, dates, and project descriptions are sourced from the verified resume.

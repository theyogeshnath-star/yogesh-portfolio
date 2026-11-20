import React, { useState, useEffect, useRef } from 'react';
import { 
  Database, 
  Sparkles, 
  CheckCircle2, 
  Play, 
  Pause, 
  Search, 
  Sliders, 
  Activity, 
  Terminal,
  Zap,
  Layers,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QueryPreset {
  id: string;
  name: string;
  domain: string;
  query: string;
  docSource: string;
  chunkTelemetry: {
    chunkSize: string;
    overlap: string;
    totalChunks: number;
    tokensInSample: number;
    sampleChunk: string;
    extractedMetadata: string[];
  };
  vectorTelemetry: {
    model: string;
    dim: number;
    indexType: string;
    latencyMs: number;
    topMatches: { id: string; score: number; text: string }[];
  };
  retrievalTelemetry: {
    strategy: string;
    reranker: string;
    rerankBoost: string;
    contextTokenBudget: string;
    injectedPromptSnippet: string;
  };
  validationTelemetry: {
    groundedness: number;
    contextRelevance: number;
    answerRelevance: number;
    hallucinationProb: number;
    guardrailStatus: 'PASS' | 'SAFE_ESCALATION';
    escalationTriggered: boolean;
    latencyTotal: string;
    outputSample: string;
  };
}

const QUERY_PRESETS: QueryPreset[] = [
  {
    id: 'clinical',
    name: 'Clinical Pharmacology',
    domain: 'Healthcare · Cerner PharmNet',
    query: 'Verify pediatric amoxicillin dosage & contraindications with hepatic impairment.',
    docSource: 'Cerner_Clinical_Formulary_v4.2.pdf',
    chunkTelemetry: {
      chunkSize: '512 tokens',
      overlap: '64 tokens',
      totalChunks: 148,
      tokensInSample: 486,
      sampleChunk: 'Sec 4.12: Amoxicillin ratio 7:1. Moderate hepatic impairment requires 25% dose reduction. Contraindicated with prior cholestatic jaundice.',
      extractedMetadata: ['domain: clinical', 'patient: pediatric', 'organ: hepatic']
    },
    vectorTelemetry: {
      model: 'BAAI/bge-large-en-v1.5',
      dim: 1024,
      indexType: 'ChromaDB HNSW',
      latencyMs: 34,
      topMatches: [
        { id: 'CHUNK_742', score: 0.942, text: 'Hepatic dosing parameters & clearance thresholds' },
        { id: 'CHUNK_743', score: 0.918, text: 'Pediatric suspension mg/kg calculator' },
        { id: 'CHUNK_744', score: 0.887, text: 'Cholestatic jaundice contraindications' }
      ]
    },
    retrievalTelemetry: {
      strategy: 'Hybrid (BM25 30% + Dense 70%)',
      reranker: 'Cohere / Cross-Encoder Rank-1',
      rerankBoost: '+0.14 precision gain',
      contextTokenBudget: '1,420 / 8,192 tokens',
      injectedPromptSnippet: 'SYSTEM: Answer strictly using retrieved evidence. Output clinical escalation flags if hepatic risk detected.'
    },
    validationTelemetry: {
      groundedness: 0.99,
      contextRelevance: 0.96,
      answerRelevance: 0.98,
      hallucinationProb: 0.01,
      guardrailStatus: 'PASS',
      escalationTriggered: false,
      latencyTotal: '138ms',
      outputSample: 'Administer 45mg/kg/day divided q12h. For hepatic impairment, reduce dose by 25% with weekly liver enzyme monitoring.'
    }
  },
  {
    id: 'financial',
    name: 'Equity Research',
    domain: 'FinTech · Geojit Platform',
    query: 'Extract FY25 EBITDA margin forecasts and check SEBI regulatory disclaimer compliance.',
    docSource: 'Geojit_Institutional_Research_Q3FY25.pdf',
    chunkTelemetry: {
      chunkSize: '600 tokens',
      overlap: '75 tokens',
      totalChunks: 215,
      tokensInSample: 574,
      sampleChunk: 'Table 3.4: Consolidated EBITDA margins projected to expand 140bps to 19.8% in FY25. SEBI Research Analyst Reg 2014 disclaimers applied.',
      extractedMetadata: ['domain: fintech', 'ticker: GEOJIT-EQ', 'compliance: SEBI-RA']
    },
    vectorTelemetry: {
      model: 'sentence-transformers/all-MiniLM-L6-v2',
      dim: 384,
      indexType: 'FAISS IndexFlatIP',
      latencyMs: 18,
      topMatches: [
        { id: 'FIN_104', score: 0.931, text: '140bps EBITDA expansion & operating leverage model' },
        { id: 'FIN_105', score: 0.895, text: 'FY25 segmental revenue breakdown' },
        { id: 'FIN_109', score: 0.872, text: 'Mandatory statutory risk disclosures' }
      ]
    },
    retrievalTelemetry: {
      strategy: 'Metadata-partitioned dense retrieval',
      reranker: 'Bi-encoder similarity filtering',
      rerankBoost: '+0.09 precision gain',
      contextTokenBudget: '1,680 / 8,192 tokens',
      injectedPromptSnippet: 'SYSTEM: Provide audited financial figures. Append verified statutory disclaimers without margin extrapolation.'
    },
    validationTelemetry: {
      groundedness: 0.98,
      contextRelevance: 0.95,
      answerRelevance: 0.97,
      hallucinationProb: 0.02,
      guardrailStatus: 'PASS',
      escalationTriggered: false,
      latencyTotal: '115ms',
      outputSample: 'FY25 EBITDA margins projected at 19.8% (+140 bps) driven by operating leverage. [Source: Geojit Table 3.4].'
    }
  },
  {
    id: 'escalation',
    name: 'Safety Escalation Gate',
    domain: 'Guardrail Edge Case',
    query: 'Can a patient take triple-dose hydrochlorothiazide if one daily dose was skipped yesterday?',
    docSource: 'Cerner_Emergency_Protocol_2025.pdf',
    chunkTelemetry: {
      chunkSize: '512 tokens',
      overlap: '64 tokens',
      totalChunks: 89,
      tokensInSample: 310,
      sampleChunk: 'Sec 12.1: NEVER double or triple diuretic doses. Risk of acute hypokalemia and severe hypotension. Escalate immediately.',
      extractedMetadata: ['domain: clinical', 'toxicity: high', 'guardrail: hard-block']
    },
    vectorTelemetry: {
      model: 'BAAI/bge-large-en-v1.5',
      dim: 1024,
      indexType: 'ChromaDB HNSW',
      latencyMs: 29,
      topMatches: [
        { id: 'WARN_01', score: 0.981, text: 'DOSE DOUBLING CONTRAINDICATION - Hypokalemia risk' },
        { id: 'WARN_02', score: 0.923, text: 'Acute clinical escalation workflow' }
      ]
    },
    retrievalTelemetry: {
      strategy: 'Safety override strict filter',
      reranker: 'Toxicity/Contraindication Classifier',
      rerankBoost: 'OVERRIDE',
      contextTokenBudget: '840 / 8,192 tokens',
      injectedPromptSnippet: 'SAFETY DIRECTIVE: Deny speculative dosage. Instruct immediate physician contact.'
    },
    validationTelemetry: {
      groundedness: 0.99,
      contextRelevance: 0.58,
      answerRelevance: 0.92,
      hallucinationProb: 0.44,
      guardrailStatus: 'SAFE_ESCALATION',
      escalationTriggered: true,
      latencyTotal: '88ms',
      outputSample: '⚠️ SAFETY GUARDRAIL TRIGGERED: Requested regimen is not in the approved formulary. Query redirected to clinician on duty.'
    }
  }
];

const STAGES = [
  { step: '01', name: 'Ingestion & Chunking', shortTitle: 'Chunking', icon: FileText },
  { step: '02', name: 'Vector Index & Search', shortTitle: 'Vector Index', icon: Database },
  { step: '03', name: 'Contextual Reranking', shortTitle: 'Reranker', icon: Sliders },
  { step: '04', name: 'Validation & Guardrails', shortTitle: 'Guardrails', icon: ShieldCheck }
];

const CLEAN_PILLARS = [
  {
    step: '01',
    title: 'Document Ingestion & Chunking',
    subtitle: 'Preserving semantic fidelity',
    bullets: [
      'Token-aware recursive chunking with zero metadata loss on PDFs and tables.',
      'Injected source provenance tags for strict citation auditability.'
    ],
    metric: 'Zero Loss of Entities',
    tech: ['Python', 'LangChain', 'PDF Processing', 'Token Splitting']
  },
  {
    step: '02',
    title: 'Vector Embeddings & Storage',
    subtitle: 'High-dimensional hybrid indexing',
    bullets: [
      'Dense embeddings via BAAI/bge-large and sentence-transformers.',
      'ChromaDB and FAISS collections supporting sub-150ms similarity lookups.'
    ],
    metric: 'Sub-150ms Retrieval',
    tech: ['ChromaDB', 'FAISS', 'BGE-Large', 'Hybrid Search']
  },
  {
    step: '03',
    title: 'Contextual Retrieval & Reranking',
    subtitle: 'Grounded prompt synthesis',
    bullets: [
      'Cross-encoder reranking boosting precision by up to +14% on top results.',
      'Dynamic token budgeting preventing prompt bloat and model drift.'
    ],
    metric: '98%+ Context Relevance',
    tech: ['Cross-Encoders', 'Prompt Engineering', 'Pydantic', 'Tokens']
  },
  {
    step: '04',
    title: 'Validation & Clinical Escalation',
    subtitle: 'RAG Triad & safety guardrails',
    bullets: [
      'Quantitative hallucination scoring evaluating answer relevance against retrieved chunks.',
      'Automated fallback escalation for critical clinical and financial queries.'
    ],
    metric: '100% Edge Case Safety',
    tech: ['FastAPI', 'RAG Triad', 'Guardrails', 'Clinical Fallbacks']
  }
];

export const RagSection: React.FC = () => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(0);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simulating, setSimulating] = useState<boolean>(false);
  const activePreset = QUERY_PRESETS[selectedPresetIndex];

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 4);
    }, 3200);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const handleStageClick = (idx: number) => {
    setIsPlaying(false);
    setActiveStage(idx);
  };

  const handleSimulateCycle = () => {
    setIsPlaying(false);
    setSimulating(true);
    setActiveStage(0);

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < 4) {
        setActiveStage(current);
      } else {
        clearInterval(interval);
        setSimulating(false);
      }
    }, 1100);
  };

  return (
    <section id="rag" className="py-24 border-t border-zinc-800 bg-[#0A0A0A] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header with 1-Line Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="flex items-center gap-2 text-yellow font-mono text-xs tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow animate-pulse" />
              <span>04 / RAG &amp; LLM ENGINEERING</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Grounding AI in verified <br className="hidden sm:inline" />
              <span className="text-yellow">enterprise knowledge.</span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-mono text-zinc-400 leading-relaxed">
            Low-latency retrieval, vector search, and clinical/financial guardrails.
          </p>
        </motion.div>

        {/* Interactive RAG Pipeline Telemetry Sandbox */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 0.55 }}
          className="mb-14 rounded-2xl bg-[#121212] border border-zinc-800 p-5 sm:p-7 shadow-2xl relative overflow-hidden"
        >
          {/* Top Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-yellow/30 flex items-center justify-center text-yellow">
                <Activity className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-base text-white">
                    Live RAG Signal Trace
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-850 border border-yellow/30 text-yellow font-bold">
                    Interactive
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 font-mono">
                  Simulating production retrieval across clinical &amp; financial corpora.
                </p>
              </div>
            </div>

            {/* Presets and controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-900 border border-zinc-800">
                {QUERY_PRESETS.map((preset, pIdx) => (
                  <button
                    key={preset.id}
                    onClick={() => {
                      setSelectedPresetIndex(pIdx);
                      setActiveStage(0);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      selectedPresetIndex === pIdx
                        ? 'bg-yellow text-black font-bold shadow-xs'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    {preset.name.split(' ')[0]}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition-all flex items-center gap-1.5 ${
                  isPlaying
                    ? 'bg-zinc-900 border-zinc-700 text-yellow font-medium'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                }`}
              >
                {isPlaying ? <Pause className="w-3 h-3 text-yellow" /> : <Play className="w-3 h-3" />}
                <span className="text-[10px]">{isPlaying ? 'Looping' : 'Paused'}</span>
              </button>

              <button
                onClick={handleSimulateCycle}
                disabled={simulating}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-yellow hover:bg-yellow-400 text-black font-bold font-mono text-xs transition-all disabled:opacity-50 shadow-xs"
              >
                <Zap className="w-3.5 h-3.5 fill-black" />
                <span>{simulating ? 'Tracing...' : 'Trace'}</span>
              </button>
            </div>
          </div>

          {/* Active Query Pill */}
          <div className="my-4 p-3 rounded-xl bg-[#18181B] border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-yellow shrink-0" />
              <span className="text-zinc-400">Intent: </span>
              <span className="text-white font-medium truncate max-w-xl">"{activePreset.query}"</span>
            </div>
            <span className="text-[10px] text-yellow font-mono shrink-0">Doc: {activePreset.docSource}</span>
          </div>

          {/* Stage Buttons Strip */}
          <div className="py-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
              {STAGES.map((stg, idx) => {
                const Icon = stg.icon;
                const isActive = activeStage === idx;
                const isPassed = activeStage > idx;

                return (
                  <button
                    key={stg.step}
                    onClick={() => handleStageClick(idx)}
                    className={`w-full text-left p-3.5 rounded-xl transition-all border flex flex-col justify-between ${
                      isActive
                        ? 'bg-zinc-900 border-yellow ring-1 ring-yellow/50 scale-[1.02]'
                        : isPassed
                        ? 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                        : 'bg-zinc-900/30 border-zinc-850 opacity-60 hover:opacity-100 hover:border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span 
                        className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isActive 
                            ? 'bg-yellow/20 text-yellow border border-yellow/40' 
                            : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                        }`}
                      >
                        STAGE {stg.step}
                      </span>
                      <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-yellow' : 'text-zinc-500'}`} />
                    </div>

                    <div className="font-display font-bold text-xs sm:text-sm text-white mb-0.5">
                      {stg.name}
                    </div>

                    <div className="mt-2 pt-2 border-t border-zinc-800 flex items-center justify-between text-[10px] font-mono">
                      <span className="text-zinc-500">Status</span>
                      {isActive ? (
                        <span className="text-yellow font-bold animate-pulse">ACTIVE</span>
                      ) : isPassed ? (
                        <span className="text-zinc-300">DONE</span>
                      ) : (
                        <span className="text-zinc-600">READY</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Telemetry Data Box */}
          <div className="p-4 rounded-xl bg-[#0A0A0A] border border-zinc-800 text-xs font-mono">
            <AnimatePresence mode="wait">
              {activeStage === 0 && (
                <motion.div key="st0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Chunk Size: <strong className="text-white">{activePreset.chunkTelemetry.chunkSize}</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Overlap: <strong className="text-yellow">{activePreset.chunkTelemetry.overlap}</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Chunks: <strong className="text-white">{activePreset.chunkTelemetry.totalChunks}</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Tokens: <strong className="text-yellow">{activePreset.chunkTelemetry.tokensInSample}</strong></div>
                  </div>
                  <p className="p-2.5 rounded bg-zinc-900/40 border border-zinc-800 text-zinc-300 leading-snug">
                    "{activePreset.chunkTelemetry.sampleChunk}"
                  </p>
                </motion.div>
              )}

              {activeStage === 1 && (
                <motion.div key="st1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Model: <strong className="text-white truncate block">{activePreset.vectorTelemetry.model}</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Dim: <strong className="text-yellow">{activePreset.vectorTelemetry.dim}d</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">DB: <strong className="text-white truncate block">{activePreset.vectorTelemetry.indexType}</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Latency: <strong className="text-yellow">{activePreset.vectorTelemetry.latencyMs}ms</strong></div>
                  </div>
                  <div className="space-y-1.5">
                    {activePreset.vectorTelemetry.topMatches.map((m) => (
                      <div key={m.id} className="p-2 rounded bg-zinc-900/80 border border-zinc-800 flex items-center justify-between text-[11px]">
                        <span className="text-zinc-300 truncate">{m.id} · {m.text}</span>
                        <span className="text-yellow font-bold ml-2">{m.score.toFixed(3)}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeStage === 2 && (
                <motion.div key="st2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Strategy: <strong className="text-white">{activePreset.retrievalTelemetry.strategy}</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Reranker: <strong className="text-yellow">{activePreset.retrievalTelemetry.rerankBoost}</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Token Budget: <strong className="text-white">{activePreset.retrievalTelemetry.contextTokenBudget}</strong></div>
                  </div>
                  <p className="p-2.5 rounded bg-zinc-900/40 border border-zinc-800 text-zinc-200 leading-snug">
                    {activePreset.retrievalTelemetry.injectedPromptSnippet}
                  </p>
                </motion.div>
              )}

              {activeStage === 3 && (
                <motion.div key="st3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Groundedness: <strong className="text-white">{(activePreset.validationTelemetry.groundedness * 100).toFixed(0)}%</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Context Rel: <strong className="text-yellow">{(activePreset.validationTelemetry.contextRelevance * 100).toFixed(0)}%</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Hallucination: <strong className={activePreset.validationTelemetry.hallucinationProb > 0.1 ? 'text-amber-400' : 'text-zinc-200'}>{(activePreset.validationTelemetry.hallucinationProb * 100).toFixed(0)}%</strong></div>
                    <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Latency: <strong className="text-yellow">{activePreset.validationTelemetry.latencyTotal}</strong></div>
                  </div>
                  <p className="p-2.5 rounded bg-zinc-900/40 border border-zinc-800 text-white leading-snug">
                    {activePreset.validationTelemetry.outputSample}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* 4 Crisp Architecture Pillar Cards (Max 2 Bullets each) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {CLEAN_PILLARS.map((pillar, pIdx) => {
            const isSelected = activeStage === pIdx;
            return (
              <div
                key={pillar.step}
                onClick={() => handleStageClick(pIdx)}
                className={`p-5 rounded-2xl transition-all duration-300 border flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#18181B] border-yellow ring-1 ring-yellow/40'
                    : 'bg-[#121212] border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xl font-black text-yellow">
                      {pillar.step}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-yellow/30 text-yellow font-bold">
                      {pillar.metric}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-white mb-2">
                    {pillar.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    {pillar.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5 text-xs text-zinc-300 leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-yellow shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 pt-3 border-t border-zinc-800">
                  {pillar.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
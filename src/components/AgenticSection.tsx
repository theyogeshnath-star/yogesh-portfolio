import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Network, 
  ShieldCheck, 
  UserCheck, 
  Terminal, 
  ArrowRight, 
  Zap, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Layers,
  Cpu,
  Workflow
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AgentNode {
  id: string;
  name: string;
  role: string;
  category: 'supervisor' | 'worker' | 'hitl' | 'evaluator';
  x: number;
  y: number;
  accent: string;
  tech: string;
}

interface GraphScenario {
  id: string;
  name: string;
  domain: string;
  description: string;
  executionSteps: {
    stepIndex: number;
    activeNodeId: string;
    targetNodeId?: string;
    stateLabel: string;
    logText: string;
    statePayload: Record<string, string | number | boolean>;
  }[];
}

const AGENT_NODES: AgentNode[] = [
  {
    id: 'supervisor',
    name: 'Supervisor Orchestrator',
    role: 'DAG Planner & Task Router',
    category: 'supervisor',
    x: 50,
    y: 20,
    accent: '#FACC15',
    tech: 'LangGraph StateGraph'
  },
  {
    id: 'research',
    name: 'Knowledge RAG Agent',
    role: 'Vector Search & Doc Synthesis',
    category: 'worker',
    x: 18,
    y: 52,
    accent: '#FACC15',
    tech: 'ChromaDB / Embeddings'
  },
  {
    id: 'quantitative',
    name: 'Quantitative Tool Agent',
    role: 'Pandas Math & API Execution',
    category: 'worker',
    x: 42,
    y: 58,
    accent: '#FACC15',
    tech: 'Pandas / FastAPI Tools'
  },
  {
    id: 'profiling',
    name: 'Risk & Profiling Agent',
    role: 'Customer Risk Horizon Modeling',
    category: 'worker',
    x: 82,
    y: 52,
    accent: '#FACC15',
    tech: 'Rule Engine / Persona'
  },
  {
    id: 'hitl',
    name: 'Human-in-the-Loop Gate',
    role: 'Advisor Sign-off Checkpoint',
    category: 'hitl',
    x: 30,
    y: 86,
    accent: '#FACC15',
    tech: 'LangGraph Interrupt()'
  },
  {
    id: 'verification',
    name: 'Compliance & Guardrails',
    role: 'Output Verification & Audit',
    category: 'evaluator',
    x: 70,
    y: 86,
    accent: '#FACC15',
    tech: 'Pydantic / SEBI Guard'
  }
];

const SCENARIOS: GraphScenario[] = [
  {
    id: 'financial',
    name: 'Financial Advisory Workflow',
    domain: 'FinTech · Geojit Case Study',
    description: 'Advisor requests portfolio rebalancing proposal with compliance and human sign-off.',
    executionSteps: [
      {
        stepIndex: 1,
        activeNodeId: 'supervisor',
        targetNodeId: 'research',
        stateLabel: 'PLAN_DAG',
        logText: '[Supervisor] Decomposing goal into sub-tasks: [rag_circulars -> quant_variance -> hitl_gate].',
        statePayload: { status: 'PLANNING', client_id: 'GEOJIT-9042', target_beta: 1.05 }
      },
      {
        stepIndex: 2,
        activeNodeId: 'research',
        targetNodeId: 'quantitative',
        stateLabel: 'RAG_LOOKUP',
        logText: '[Research Agent] ChromaDB query completed: 3 SEBI asset circulars retrieved (sim: 0.942).',
        statePayload: { chunks: 3, top_sim: 0.942, latency: '42ms' }
      },
      {
        stepIndex: 3,
        activeNodeId: 'quantitative',
        targetNodeId: 'hitl',
        stateLabel: 'TOOL_EXECUTION',
        logText: '[Quant Tool] Pandas calculated portfolio allocation delta: -18% variance vs benchmark.',
        statePayload: { equity_wt: '55%', debt_wt: '45%', rebalance: '+5% debt' }
      },
      {
        stepIndex: 4,
        activeNodeId: 'hitl',
        targetNodeId: 'verification',
        stateLabel: 'HITL_APPROVAL',
        logText: '[HITL Gate] Authorization gate confirmed: Licensed Advisor approved allocation.',
        statePayload: { advisor_id: 'ADV-419', status: 'AUTHORIZED', audited: true }
      },
      {
        stepIndex: 5,
        activeNodeId: 'verification',
        targetNodeId: 'supervisor',
        stateLabel: 'DISPATCH',
        logText: '[Verification] SEBI compliance check passed. Final briefing delivered in 1.24s.',
        statePayload: { compliance: '100% PASS', tokens: 1840, exec_time: '1.24s' }
      }
    ]
  },
  {
    id: 'clinical',
    name: 'Clinical Protocol Triage',
    domain: 'Healthcare · Cerner Case Study',
    description: 'Physician checks complex patient drug interaction; triggers clinical escalation protocol.',
    executionSteps: [
      {
        stepIndex: 1,
        activeNodeId: 'supervisor',
        targetNodeId: 'research',
        stateLabel: 'TRIAGE_QUERY',
        logText: '[Supervisor] Categorizing entities: [amoxicillin + warfarin, renal impairment].',
        statePayload: { domain: 'CLINICAL', acuity: 'HIGH', cohort: 'geriatric' }
      },
      {
        stepIndex: 2,
        activeNodeId: 'research',
        targetNodeId: 'verification',
        stateLabel: 'MONOGRAPH_SEARCH',
        logText: '[Research Agent] Formulary Sec 7.2 retrieved: potential anticoagulant interaction flagged.',
        statePayload: { match: 'CONFIRMED', risk: 'MODERATE_HIGH' }
      },
      {
        stepIndex: 3,
        activeNodeId: 'verification',
        targetNodeId: 'hitl',
        stateLabel: 'ESCALATION_GATE',
        logText: '[Guardrails] Automated dispensing rejected: routing mandatory escalation to Clinician.',
        statePayload: { auto_dispense: false, reason: 'INR_MONITORING' }
      },
      {
        stepIndex: 4,
        activeNodeId: 'hitl',
        targetNodeId: 'supervisor',
        stateLabel: 'CLINICIAN_SIGN_OFF',
        logText: '[HITL Gate] Attending Physician authorized: daily INR check & dosage adjustment.',
        statePayload: { license: 'MD-88102', action: 'AUTHORIZED' }
      },
      {
        stepIndex: 5,
        activeNodeId: 'supervisor',
        stateLabel: 'SAFE_RESPONSE',
        logText: '[Supervisor] Complete audit trail saved. Clinical summary delivered safely.',
        statePayload: { status: 'DELIVERED', audit_id: 'TRX-CLN-9921' }
      }
    ]
  },
  {
    id: 'automated',
    name: 'Automated E-Commerce Discovery',
    domain: 'Retail AI · Target Case Study',
    description: 'Natural language intent converted to multi-attribute constraint satisfaction.',
    executionSteps: [
      {
        stepIndex: 1,
        activeNodeId: 'supervisor',
        targetNodeId: 'profiling',
        stateLabel: 'INTENT_PARSE',
        logText: '[Supervisor] Intent parsed: waterproof hiking boots under $120 size 10.5 wide.',
        statePayload: { intent: 'BUNDLE', max_price: 120, size: '10.5W' }
      },
      {
        stepIndex: 2,
        activeNodeId: 'profiling',
        targetNodeId: 'quantitative',
        stateLabel: 'USER_PREFERENCE',
        logText: '[Profiling Agent] User affinity profile applied: outdoor durability preference 0.91.',
        statePayload: { affinity: 0.91, tag: 'outdoor_durable' }
      },
      {
        stepIndex: 3,
        activeNodeId: 'quantitative',
        targetNodeId: 'verification',
        stateLabel: 'INVENTORY_TOOL',
        logText: '[Tool Execution] Called warehouse API via FastAPI webhook: 4 in-stock items found.',
        statePayload: { api_latency: '14ms', in_stock: 4 }
      },
      {
        stepIndex: 4,
        activeNodeId: 'verification',
        targetNodeId: 'supervisor',
        stateLabel: 'DELIVER',
        logText: '[Verification] Price and inventory verified. Formatted recommendation delivered.',
        statePayload: { top_item: 'TrailShield Pro 10.5W', match: '99%' }
      }
    ]
  }
];

const CLEAN_PATTERNS = [
  {
    name: 'Supervisor-Worker Topology',
    tag: 'LangGraph StateGraph',
    bullets: [
      'Central supervisor partitions user intent into specialized worker tasks.',
      'Stateful graph orchestration with typed shared state and conditional routing.'
    ]
  },
  {
    name: 'Autonomous Tool Calling',
    tag: 'Pydantic & Webhooks',
    bullets: [
      'Schema-validated tool parameters for ChromaDB, Pandas, and REST APIs.',
      'Deterministic error-recovery loops prevent pipeline failures.'
    ]
  },
  {
    name: 'Human-in-the-Loop Checkpoints',
    tag: 'LangGraph Interrupt()',
    bullets: [
      'Execution pauses at critical gates requiring registered advisor sign-off.',
      'Immutable audit trail recording human feedback and authorization.'
    ]
  },
  {
    name: 'ReAct & Planner-Executor Loops',
    tag: 'Reasoning + Action',
    bullets: [
      'Iterative thought-action-observation cycles with maximum step limits.',
      'Context pruning maintains token economy and prevents infinite looping.'
    ]
  }
];

export const AgenticSection: React.FC = () => {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState<number>(0);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const activeScenario = SCENARIOS[selectedScenarioIndex];
  const currentStep = activeScenario.executionSteps[currentStepIndex] || activeScenario.executionSteps[0];

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = window.setInterval(() => {
      setCurrentStepIndex((prev) => (prev + 1) % activeScenario.executionSteps.length);
    }, 3000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, activeScenario]);

  const handleScenarioChange = (idx: number) => {
    setSelectedScenarioIndex(idx);
    setCurrentStepIndex(0);
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    setCurrentStepIndex((prev) => (prev + 1) % activeScenario.executionSteps.length);
  };

  const getNodePos = (id: string) => {
    const node = AGENT_NODES.find((n) => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 50, y: 50 };
  };

  return (
    <section id="agents" className="py-24 border-t border-zinc-800 bg-[#0A0A0A] text-white relative">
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
              <span>05 / AGENTIC AI &amp; ORCHESTRATION</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Specialized agents <br className="hidden sm:inline" />
              <span className="text-yellow">collaborating as one.</span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-mono text-zinc-400 leading-relaxed">
            Stateful supervisor-worker multi-agent systems built with LangGraph.
          </p>
        </motion.div>

        {/* Live Multi-Agent Orchestration Graph Sandbox */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 0.55 }}
          className="mb-14 rounded-2xl bg-[#121212] border border-zinc-800 p-5 sm:p-7 shadow-2xl relative overflow-hidden"
        >
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-yellow/30 flex items-center justify-center text-yellow">
                <Workflow className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-base text-white">
                    Live LangGraph State Machine
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-850 border border-yellow/30 text-yellow font-bold">
                    StateGraph
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 font-mono">
                  Autonomous task delegation with dynamic routing and human approval gates.
                </p>
              </div>
            </div>

            {/* Presets and controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-900 border border-zinc-800">
                {SCENARIOS.map((sc, sIdx) => (
                  <button
                    key={sc.id}
                    onClick={() => handleScenarioChange(sIdx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      selectedScenarioIndex === sIdx
                        ? 'bg-yellow text-black font-bold shadow-xs'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    {sc.name.split(' ')[0]}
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
                onClick={handleStepNext}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-zinc-200 transition-colors"
              >
                <span>Step</span>
                <ArrowRight className="w-3 h-3 text-yellow" />
              </button>
            </div>
          </div>

          {/* Active Scenario Banner */}
          <div className="my-4 p-3 rounded-xl bg-[#18181B] border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs font-mono">
            <div>
              <span className="text-yellow font-bold">{activeScenario.name}</span>
              <span className="text-zinc-300"> — {activeScenario.description}</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] shrink-0">
              <span className="text-zinc-400">Step {currentStepIndex + 1}/{activeScenario.executionSteps.length}</span>
              <span className="px-2 py-0.5 rounded bg-zinc-900 border border-yellow/30 text-yellow font-bold">
                STATE: {currentStep.stateLabel}
              </span>
            </div>
          </div>

          {/* SVG Node Graph Canvas */}
          <div className="relative w-full h-[380px] bg-[#0D0D0E] rounded-2xl border border-zinc-800 p-4 overflow-hidden select-none">
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="activeAgentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FACC15" />
                  <stop offset="100%" stopColor="#EAB308" />
                </linearGradient>
              </defs>

              {[
                { from: 'supervisor', to: 'research' },
                { from: 'supervisor', to: 'quantitative' },
                { from: 'supervisor', to: 'profiling' },
                { from: 'research', to: 'hitl' },
                { from: 'quantitative', to: 'hitl' },
                { from: 'hitl', to: 'verification' },
                { from: 'verification', to: 'supervisor' }
              ].map((link, lIdx) => {
                const p1 = getNodePos(link.from);
                const p2 = getNodePos(link.to);
                const midY = (p1.y + p2.y) / 2;
                const pathD = `M ${p1.x} ${p1.y} C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;

                const isActivePath = 
                  (currentStep.activeNodeId === link.from && currentStep.targetNodeId === link.to) ||
                  (currentStep.activeNodeId === link.to && currentStep.targetNodeId === link.from);

                return (
                  <g key={lIdx}>
                    <path d={pathD} fill="none" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.8" />
                    {isActivePath && (
                      <path d={pathD} fill="none" stroke="url(#activeAgentGrad)" strokeWidth="2.2" />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Interactive Node Badges */}
            {AGENT_NODES.map((node) => {
              const isActive = currentStep.activeNodeId === node.id;
              const isTarget = currentStep.targetNodeId === node.id;

              return (
                <div
                  key={node.id}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  className="absolute z-20 cursor-pointer"
                >
                  <div 
                    className={`p-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 border ${
                      isActive
                        ? 'bg-zinc-900 border-yellow scale-105 ring-2 ring-yellow/50 shadow-md'
                        : isTarget
                        ? 'bg-zinc-900/90 border-zinc-600'
                        : 'bg-[#141416] border-zinc-800 hover:border-zinc-700'
                    }`}
                    style={{ minWidth: 140 }}
                  >
                    <div 
                      className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 bg-yellow/15 border border-yellow/30 text-yellow"
                    >
                      {node.category === 'supervisor' ? <Cpu className="w-3 h-3 text-yellow" /> :
                       node.category === 'hitl' ? <UserCheck className="w-3 h-3 text-yellow" /> :
                       node.category === 'evaluator' ? <ShieldCheck className="w-3 h-3 text-yellow" /> :
                       <Bot className="w-3 h-3 text-yellow" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-bold text-white font-mono truncate">
                        {node.name.split(' ')[0]}
                      </div>
                      <div className="text-[9px] font-mono text-zinc-400 truncate">
                        {node.tech.split(' ')[0]}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live State Mutation Console */}
          <div className="mt-3 p-3.5 rounded-xl bg-[#0A0A0A] border border-zinc-800 font-mono text-xs">
            <div className="p-2.5 rounded bg-zinc-900/60 border border-zinc-800 text-zinc-200 mb-2.5">
              <span className="text-yellow font-bold mr-2">&gt;</span>
              <span>{currentStep.logText}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              {Object.entries(currentStep.statePayload).map(([key, val]) => (
                <div key={key} className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 truncate">
                  <span className="text-zinc-400">{key}: </span>
                  <strong className="text-yellow">{typeof val === 'boolean' ? (val ? 'true' : 'false') : String(val)}</strong>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 4 Crisp Agentic Pattern Cards (Max 2 Bullets Each) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CLEAN_PATTERNS.map((pat, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-[#121212] border border-zinc-800 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-display font-bold text-base sm:text-lg text-white">
                  {pat.name}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-zinc-900 border border-yellow/30 text-yellow font-bold shrink-0">
                  {pat.tag}
                </span>
              </div>

              <div className="space-y-1.5 mt-3">
                {pat.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-2 text-xs text-zinc-300 leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 text-yellow shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
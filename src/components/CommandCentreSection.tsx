import React, { useState } from 'react';
import {
  Activity,
  ShieldCheck,
  Lock,
  GitBranch,
  AlertTriangle,
  Clock,
  Coins,
  CheckCircle2,
  FileSearch,
} from 'lucide-react';

interface DemoTrace {
  id: string;
  label: string;
  subtitle: string;
  idempotencyKey: string;
  lockStatus: string;
  piiMasked: number;
  guardrailResult: 'PASS' | 'HUMAN_REVIEW';
  totalLatencyMs: number;
  promptTokens: number;
  completionTokens: number;
  estCostUsd: string;
  steps: Array<{ name: string; type: string; ms: number; status: 'ok' | 'gated'; note: string }>;
  auditLog: string[];
}

const DEMO_TRACES: DemoTrace[] = [
  {
    id: 'compliance-agent',
    label: 'Compliance Guardrail Flow',
    subtitle: 'Illustrative enterprise agent trace with PII/PHI masking and audit logging.',
    idempotencyKey: 'idem_demo_9f2a4c11',
    lockStatus: 'ACQUIRED · RELEASED',
    piiMasked: 3,
    guardrailResult: 'PASS',
    totalLatencyMs: 1180,
    promptTokens: 1240,
    completionTokens: 310,
    estCostUsd: '$0.0062',
    steps: [
      { name: 'PII / PHI Masking Filter', type: 'SAFETY', ms: 42, status: 'ok', note: '3 entities redacted before LLM call' },
      { name: 'Supervisor Intent Router', type: 'AGENT', ms: 210, status: 'ok', note: 'Dispatched to Policy + RAG worker' },
      { name: 'Grounded Retrieval Lookup', type: 'RAG', ms: 138, status: 'ok', note: 'Top-3 metadata-scoped passages' },
      { name: 'LLM Synthesis (Structured JSON)', type: 'LLM', ms: 710, status: 'ok', note: 'Pydantic schema validated' },
      { name: 'Audit Log & Policy Gate', type: 'AUDIT', ms: 80, status: 'ok', note: 'Signed trace persisted' },
    ],
    auditLog: [
      '[INFO] Demo trace initialized · key=idem_demo_9f2a4c11',
      '[MASK] Redacted 3 sensitive tokens prior to model invocation',
      '[VAL ] Output schema matches contract (0 missing fields)',
      '[DONE] Delivered with compliance trace ID appended',
    ],
  },
  {
    id: 'hitl-escalation',
    label: 'HITL Advisory Gate',
    subtitle: 'Illustrative multi-agent pause awaiting authorized human review.',
    idempotencyKey: 'idem_demo_4b8e72d0',
    lockStatus: 'CHECKPOINT HELD',
    piiMasked: 2,
    guardrailResult: 'HUMAN_REVIEW',
    totalLatencyMs: 1640,
    promptTokens: 1860,
    completionTokens: 420,
    estCostUsd: '$0.0089',
    steps: [
      { name: 'Session & Risk Profile Load', type: 'MEMORY', ms: 65, status: 'ok', note: 'Loaded advisor context snapshot' },
      { name: 'Quantitative Worker Tool', type: 'TOOL', ms: 195, status: 'ok', note: 'Deterministic variance calculation' },
      { name: 'Research RAG Grounding', type: 'RAG', ms: 170, status: 'ok', note: 'Retrieved policy guidance chunks' },
      { name: 'LLM Draft Briefing', type: 'LLM', ms: 890, status: 'ok', note: 'Citations linked to source IDs' },
      { name: 'Human-in-the-Loop Interrupt', type: 'HITL', ms: 320, status: 'gated', note: 'Paused pending licensed sign-off' },
    ],
    auditLog: [
      '[INFO] Multi-agent state graph entered ADVISORY_REVIEW',
      '[GATE] Automatic dispatch blocked by policy rule',
      '[HOLD] Awaiting human authorization token before release',
      '[AUDT] Full draft + source provenance saved to audit store',
    ],
  },
  {
    id: 'idempotent-retry',
    label: 'Idempotency & Concurrency',
    subtitle: 'Illustrative duplicate-request suppression and optimistic lock handling.',
    idempotencyKey: 'idem_demo_7c1d05a8',
    lockStatus: 'DUPLICATE BLOCKED',
    piiMasked: 1,
    guardrailResult: 'PASS',
    totalLatencyMs: 94,
    promptTokens: 0,
    completionTokens: 0,
    estCostUsd: '$0.0000',
    steps: [
      { name: 'Request Fingerprint Check', type: 'GUARD', ms: 18, status: 'ok', note: 'Matched existing idempotency key' },
      { name: 'Concurrency Lock Verification', type: 'LOCK', ms: 24, status: 'ok', note: 'Prevented overlapping write' },
      { name: 'Cached State Replay', type: 'CACHE', ms: 36, status: 'ok', note: 'Zero redundant LLM tokens spent' },
      { name: 'Audit Duplicate Event', type: 'AUDIT', ms: 16, status: 'ok', note: 'Logged safe replay response' },
    ],
    auditLog: [
      '[INFO] Incoming retry matches key=idem_demo_7c1d05a8',
      '[LOCK] Duplicate transaction prevented safely',
      '[COST] Saved 100% LLM invocation cost on replay',
      '[DONE] Deterministic prior result returned in 94ms',
    ],
  },
];

const PILLARS = [
  { icon: Activity, label: 'AI Observability & Tracing' },
  { icon: Coins, label: 'Token & Cost Monitoring' },
  { icon: Clock, label: 'Latency Telemetry' },
  { icon: GitBranch, label: 'Multi-Agent Orchestration' },
  { icon: ShieldCheck, label: 'Compliance Guardrails' },
  { icon: FileSearch, label: 'Audit Logging' },
  { icon: Lock, label: 'Idempotency & Concurrency' },
];

export const CommandCentreSection: React.FC = () => {
  const [traceId, setTraceId] = useState<string>(DEMO_TRACES[0].id);
  const trace = DEMO_TRACES.find((t) => t.id === traceId) ?? DEMO_TRACES[0];
  const maxStepMs = Math.max(...trace.steps.map((s) => s.ms), 1);

  return (
    <section id="command-centre" className="py-24 bg-[#141518] text-[#F7F6F2] border-t border-[#2C3039] relative overflow-hidden">
      <div className="absolute inset-0 charcoal-grid opacity-45 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header + Mandatory Demo Data Label */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C58A28] font-semibold">
                03 / AI Engineering Command Centre
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C58A28]/15 border border-[#C58A28]/50 text-[#E3B058] text-[10px] font-mono uppercase tracking-wider font-semibold">
                <AlertTriangle className="w-3 h-3" />
                Demonstration Data · Illustrative Simulation
              </span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.04]">
              Observability, safety &amp; <span className="font-serif italic font-normal text-[#E3B058]">reliability patterns.</span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Interactive reference dashboard demonstrating how I architect traceable, cost-aware, compliant AI pipelines. All telemetry figures shown below are <strong className="text-zinc-200">illustrative demonstration data</strong>, not live customer metrics.
          </p>
        </div>

        {/* Capability Ribbon */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PILLARS.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1B1D22] border border-[#2C3039] text-[11px] font-mono text-zinc-300"
            >
              <Icon className="w-3.5 h-3.5 text-[#C58A28]" />
              <span>{label}</span>
            </span>
          ))}
        </div>

        {/* Interactive Console Panel */}
        <div className="rounded-3xl bg-[#1B1D22] border border-[#2C3039] overflow-hidden shadow-2xl">
          {/* Scenario Tabs */}
          <div className="px-5 sm:px-6 py-4 border-b border-[#2C3039] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {DEMO_TRACES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTraceId(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                    item.id === traceId
                      ? 'bg-[#C58A28] text-[#141518] font-semibold'
                      : 'bg-[#23262E] text-zinc-300 hover:bg-[#2C3039]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400">
              DEMO TRACE · {trace.idempotencyKey}
            </span>
          </div>

          {/* KPI Strip (Illustrative Demo Data) */}
          <div className="grid grid-cols-2 md:grid-cols-5 border-b border-[#2C3039] divide-y md:divide-y-0 md:divide-x divide-[#2C3039]">
            <div className="p-5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">Demo Latency</div>
              <div className="text-2xl font-bold font-mono text-[#F7F6F2] mt-1">{trace.totalLatencyMs}ms</div>
            </div>
            <div className="p-5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">Demo Tokens</div>
              <div className="text-2xl font-bold font-mono text-[#F7F6F2] mt-1">
                {trace.promptTokens + trace.completionTokens}
              </div>
              <div className="text-[10px] font-mono text-zinc-500 mt-0.5">
                {trace.promptTokens} in / {trace.completionTokens} out
              </div>
            </div>
            <div className="p-5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">Est. Demo Cost</div>
              <div className="text-2xl font-bold font-mono text-[#E3B058] mt-1">{trace.estCostUsd}</div>
            </div>
            <div className="p-5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">PII Masked</div>
              <div className="text-2xl font-bold font-mono text-[#F7F6F2] mt-1">{trace.piiMasked}</div>
            </div>
            <div className="p-5 col-span-2 md:col-span-1">
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">Guardrail Gate</div>
              <div className={`text-sm font-mono font-bold mt-2 inline-flex items-center gap-1.5 ${
                trace.guardrailResult === 'PASS' ? 'text-emerald-400' : 'text-[#E3B058]'
              }`}>
                <CheckCircle2 className="w-4 h-4" />
                <span>{trace.guardrailResult}</span>
              </div>
            </div>
          </div>

          {/* Waterfall Trace + Audit Log */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#2C3039]">
            <div className="lg:col-span-7 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-300 font-semibold">
                  Execution Span Waterfall (Illustrative)
                </h3>
                <span className="text-[10px] font-mono text-[#C58A28]">{trace.lockStatus}</span>
              </div>

              <div className="space-y-3">
                {trace.steps.map((step, i) => {
                  const pct = Math.max(8, Math.round((step.ms / maxStepMs) * 100));
                  return (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-200">
                          <span className="text-[#C58A28] mr-2">[{step.type}]</span>
                          {step.name}
                        </span>
                        <span className="text-zinc-400">{step.ms}ms</span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-[#141518] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            step.status === 'gated' ? 'bg-[#E3B058]' : 'bg-[#C58A28]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-zinc-500">{step.note}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 bg-[#141518] flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-300 font-semibold mb-3">
                  Structured Audit Stream (Demo)
                </h3>
                <div className="space-y-2 font-mono text-[11px]">
                  {trace.auditLog.map((line, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-[#1B1D22] border border-[#2C3039] text-zinc-300 leading-relaxed">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[10px] font-mono text-zinc-500">
                * Simulated reference telemetry for architectural demonstration only. No customer or employer production metrics are displayed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

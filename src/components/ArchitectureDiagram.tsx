import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { ArchEdge, ArchNode } from '../data/caseStudies';

interface ArchitectureDiagramProps {
  title: string;
  subtitle: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
  dark?: boolean;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  title,
  subtitle,
  nodes,
  edges,
  dark = true,
}) => {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const getNodeCenter = (id: string) => {
    const node = nodes.find((n) => n.id === id);
    if (!node) return { x: 0, y: 0 };
    const w = node.width ?? 150;
    return { x: node.x + w / 2, y: node.y + 34 };
  };

  return (
    <div
      className={`rounded-2xl border overflow-hidden ${
        dark
          ? 'bg-[#111318] border-[#272C37] text-[#F8F7F4]'
          : 'bg-white border-[#E2DFD7] text-[#0E1015]'
      }`}
    >
      <div
        className={`px-6 py-5 border-b flex flex-col sm:flex-row sm:items-end justify-between gap-3 ${
          dark ? 'border-[#272C37]' : 'border-[#E2DFD7]'
        }`}
      >
        <div>
          <h3 className="text-lg font-bold tracking-tight">{title}</h3>
          <p className={`text-xs font-mono mt-1 ${dark ? 'text-zinc-400' : 'text-[#6B7280]'}`}>
            {subtitle}
          </p>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
            Verified
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full border border-dashed border-zinc-400" />
            Source Pending
          </span>
        </div>
      </div>

      {/* Scrollable Diagram Canvas */}
      <div className={`p-4 sm:p-6 overflow-x-auto ${dark ? 'charcoal-grid' : 'editorial-grid'}`}>
        <div className="relative min-w-[780px] h-[280px]">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 900 280"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <marker
                id={`arrow-${dark ? 'dark' : 'light'}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill={dark ? '#6B7280' : '#9CA3AF'} />
              </marker>
              <marker
                id="arrow-active"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#F59E0B" />
              </marker>
            </defs>

            {edges.map((edge, idx) => {
              const p1 = getNodeCenter(edge.from);
              const p2 = getNodeCenter(edge.to);
              const dx = (p2.x - p1.x) * 0.45;
              const d = `M ${p1.x} ${p1.y} C ${p1.x + dx} ${p1.y}, ${p2.x - dx} ${p2.y}, ${p2.x} ${p2.y}`;
              const highlighted = edge.from === selectedId || edge.to === selectedId;
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2 - 8;

              return (
                <g key={idx}>
                  <path
                    d={d}
                    fill="none"
                    stroke={highlighted ? '#F59E0B' : dark ? '#3F4655' : '#C9C5BC'}
                    strokeWidth={highlighted ? 2.2 : 1.4}
                    markerEnd={highlighted ? 'url(#arrow-active)' : `url(#arrow-${dark ? 'dark' : 'light'})`}
                  />
                  {edge.label && (
                    <text
                      x={mx}
                      y={my}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill={highlighted ? '#F59E0B' : dark ? '#9CA3AF' : '#6B7280'}
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {nodes.map((node) => {
            const isActive = node.id === selectedId;
            const width = node.width ?? 150;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                style={{
                  left: `${(node.x / 900) * 100}%`,
                  top: `${(node.y / 280) * 100}%`,
                  width: `${(width / 900) * 100}%`,
                }}
                className={`absolute text-left px-3 py-2.5 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-[#F59E0B] ${
                  isActive
                    ? dark
                      ? 'bg-[#1F2430] border-[#F59E0B] shadow-md'
                      : 'bg-[#FFFBEB] border-[#D97706] shadow-md'
                    : node.verified
                    ? dark
                      ? 'bg-[#161922] border-[#2D3340] hover:border-zinc-500'
                      : 'bg-[#F8F7F4] border-[#E2DFD7] hover:border-[#0E1015]'
                    : dark
                    ? 'bg-[#14161D] border-dashed border-zinc-600 hover:border-zinc-400'
                    : 'bg-[#F8F7F4] border-dashed border-zinc-400 hover:border-[#0E1015]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span
                    className={`text-[9px] font-mono uppercase tracking-wider truncate ${
                      dark ? 'text-zinc-400' : 'text-[#6B7280]'
                    }`}
                  >
                    {node.layer}
                  </span>
                  {node.verified ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full border border-dashed border-zinc-400 shrink-0" />
                  )}
                </div>
                <div className="text-[12px] font-semibold leading-tight truncate">
                  {node.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Node Inspector */}
      {activeNode && (
        <div
          className={`px-6 py-5 border-t grid grid-cols-1 md:grid-cols-12 gap-4 items-start ${
            dark ? 'border-[#272C37] bg-[#0D0F14]' : 'border-[#E2DFD7] bg-[#F8F7F4]'
          }`}
        >
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider mb-1">
              {activeNode.verified ? (
                <span className="inline-flex items-center gap-1 text-[#F59E0B]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Component
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Pending Source Access
                </span>
              )}
              <span className={dark ? 'text-zinc-500' : 'text-[#6B7280]'}>· {activeNode.layer}</span>
            </div>
            <h4 className="text-base font-bold">{activeNode.label}</h4>
            <p className={`text-sm mt-1 leading-relaxed ${dark ? 'text-zinc-300' : 'text-[#3D424D]'}`}>
              {activeNode.summary}
            </p>
          </div>

          <ul className="md:col-span-7 space-y-2 md:pl-4 md:border-l border-[#272C37]/60">
            {activeNode.details.map((d, i) => (
              <li
                key={i}
                className={`text-xs font-mono leading-relaxed flex items-start gap-2 ${
                  dark ? 'text-zinc-300' : 'text-[#3D424D]'
                }`}
              >
                <span className="text-[#F59E0B] mt-0.5">—</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

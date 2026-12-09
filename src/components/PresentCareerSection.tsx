import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import {
  OPERATIONAL_PILLARS,
  TOPOLOGY_NODES,
  type OperationalPillar,
} from '../data/profileData';

interface PresentCareerSectionProps {
  onInspectPillar: (pillar: OperationalPillar) => void;
}

const ACCENT_CLASS = {
  blue: 'card-accent-blue',
  teal: 'card-accent-teal',
  amber: 'card-accent-amber',
  slate: 'card-accent-slate',
} as const;

export function PresentCareerSection({ onInspectPillar }: PresentCareerSectionProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(TOPOLOGY_NODES[0].id);
  const activeNode =
    TOPOLOGY_NODES.find((node) => node.id === selectedNodeId) ?? TOPOLOGY_NODES[0];

  return (
    <section id="overview" className="py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-teal-700">
              01 · Present Career
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Leading Core Network &amp; Multi-Branch Infrastructure at{' '}
              <span className="text-blue-700">Betopia Group.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600 lg:pb-1">
            <span className="font-semibold text-slate-900">Sr. Executive — IT</span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span>Dhaka, Bangladesh</span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="font-mono text-xs font-medium text-teal-700 tabular-nums">
              Jul 2023 – Present
            </span>
          </div>
        </div>

        {/* Main 12-column Operational Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left 2x2 Operational Pillar Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {OPERATIONAL_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.16)] transition-transform duration-150 hover:-translate-y-0.5 ${ACCENT_CLASS[pillar.accent]}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-slate-500">
                      {pillar.category}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onInspectPillar(pillar)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <span>Inspect Operations</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Right Operational Architecture & Interactive Multi-Branch Topology Card */}
          <div className="card-accent-slate relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.16)] lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Operational Architecture
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Unified multi-branch infrastructure · Select a layer to inspect
                  </p>
                </div>
                <Layers className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
              </div>

              {/* Clean Architectural SVG Topology Diagram */}
              <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
                <svg
                  viewBox="0 0 420 170"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Unified multi-branch enterprise network architecture diagram"
                >
                  {/* Structural Link Paths */}
                  <line
                    x1="210"
                    y1="44"
                    x2="96"
                    y2="112"
                    stroke={selectedNodeId === 'branch-interconnect' ? '#0D9488' : '#CBD5E1'}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="210"
                    y1="44"
                    x2="210"
                    y2="112"
                    stroke={selectedNodeId === 'server-cluster' ? '#D97706' : '#CBD5E1'}
                    strokeWidth="2"
                  />
                  <line
                    x1="210"
                    y1="44"
                    x2="324"
                    y2="112"
                    stroke={selectedNodeId === 'access-cctv' ? '#1D4ED8' : '#CBD5E1'}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {/* Top Core Edge Node */}
                  <g>
                    <rect
                      x="118"
                      y="10"
                      width="184"
                      height="40"
                      rx="10"
                      fill={selectedNodeId === 'core-edge' ? '#0F172A' : '#FFFFFF'}
                      stroke={selectedNodeId === 'core-edge' ? '#1D4ED8' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="210"
                      y="28"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={selectedNodeId === 'core-edge' ? '#FFFFFF' : '#0F172A'}
                    >
                      Core Edge · MikroTik / Cisco
                    </text>
                    <text
                      x="210"
                      y="42"
                      textAnchor="middle"
                      fontSize="9"
                      fill={selectedNodeId === 'core-edge' ? '#94A3B8' : '#64748B'}
                    >
                      Failover · PBR · NAT
                    </text>
                  </g>

                  {/* Lower Node 1: Unified Branches */}
                  <g>
                    <rect
                      x="16"
                      y="108"
                      width="118"
                      height="48"
                      rx="10"
                      fill={selectedNodeId === 'branch-interconnect' ? '#0F766E' : '#FFFFFF'}
                      stroke={selectedNodeId === 'branch-interconnect' ? '#0F766E' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="75"
                      y="129"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill={selectedNodeId === 'branch-interconnect' ? '#FFFFFF' : '#0F172A'}
                    >
                      8+ Office Sites
                    </text>
                    <text
                      x="75"
                      y="144"
                      textAnchor="middle"
                      fontSize="8.8"
                      fill={selectedNodeId === 'branch-interconnect' ? '#CCFBF1' : '#64748B'}
                    >
                      Unified Branches
                    </text>
                  </g>

                  {/* Lower Node 2: AD & Hypervisors */}
                  <g>
                    <rect
                      x="151"
                      y="108"
                      width="118"
                      height="48"
                      rx="10"
                      fill={selectedNodeId === 'server-cluster' ? '#B45309' : '#FFFFFF'}
                      stroke={selectedNodeId === 'server-cluster' ? '#B45309' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="210"
                      y="129"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill={selectedNodeId === 'server-cluster' ? '#FFFFFF' : '#0F172A'}
                    >
                      AD &amp; Hypervisors
                    </text>
                    <text
                      x="210"
                      y="144"
                      textAnchor="middle"
                      fontSize="8.8"
                      fill={selectedNodeId === 'server-cluster' ? '#FEF3C7' : '#64748B'}
                    >
                      Proxmox · VMware
                    </text>
                  </g>

                  {/* Lower Node 3: WiFi & CCTV */}
                  <g>
                    <rect
                      x="286"
                      y="108"
                      width="118"
                      height="48"
                      rx="10"
                      fill={selectedNodeId === 'access-cctv' ? '#1D4ED8' : '#FFFFFF'}
                      stroke={selectedNodeId === 'access-cctv' ? '#1D4ED8' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="345"
                      y="129"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill={selectedNodeId === 'access-cctv' ? '#FFFFFF' : '#0F172A'}
                    >
                      WiFi &amp; CCTV
                    </text>
                    <text
                      x="345"
                      y="144"
                      textAnchor="middle"
                      fontSize="8.8"
                      fill={selectedNodeId === 'access-cctv' ? '#DBEAFE' : '#64748B'}
                    >
                      Omada · VMS
                    </text>
                  </g>
                </svg>

                {/* Accessible Interactive Layer Selector Buttons */}
                <div
                  role="tablist"
                  aria-label="Inspect operational architecture layers"
                  className="mt-3 grid grid-cols-2 gap-1.5"
                >
                  {TOPOLOGY_NODES.map((node) => {
                    const active = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`cursor-pointer rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                          active
                            ? 'bg-slate-900 text-white shadow-xs'
                            : 'bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {node.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Layer Details */}
              <div className="mt-5">
                <p className="font-mono text-xs font-semibold text-teal-700">
                  {activeNode.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {activeNode.description}
                </p>
              </div>
            </div>

            {/* Bottom Summary Metadata Row */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
              <div>
                <p className="font-mono text-xs text-slate-400">
                  Primary Stack
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-900">{activeNode.stack}</p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">
                  Scope
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-900">{activeNode.coverage}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

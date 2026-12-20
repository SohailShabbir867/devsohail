interface ProjectMockupProps {
  id: string;
}

export const AIResearchFlowMockup = () => (
  <div
    aria-hidden="true"
    className="relative flex h-full w-full flex-col overflow-hidden bg-[radial-gradient(circle_at_85%_15%,rgba(255,1,79,0.28),transparent_48%),linear-gradient(145deg,#0d0b14,#07070c)] px-4 pb-10 pt-11 text-white sm:px-5 sm:pb-11 sm:pt-12"
  >
    {/* Top Browser Chrome */}
    <div className="flex items-center justify-between rounded-t-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-[#FF4D88]" />
        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
      </div>
      <span className="rounded-full border border-white/10 bg-black/40 px-3 py-0.5 font-mono text-[9px] tracking-wider text-white/70">
        researchflow.ai · Gemini + arXiv
      </span>
      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
    </div>

    {/* App Body */}
    <div className="grid flex-1 grid-cols-12 gap-2.5 rounded-b-xl border-x border-b border-white/10 bg-[#0b0a10]/90 p-2.5 sm:p-3">
      {/* Left Query Sidebar */}
      <div className="col-span-4 flex flex-col gap-2">
        <div className="rounded-lg border border-[#FF014F]/35 bg-[#FF014F]/10 p-2">
          <p className="font-mono text-[8px] uppercase tracking-wider text-[#FF85AD]">
            Active Query
          </p>
          <p className="mt-0.5 text-[9.5px] font-semibold leading-tight text-white">
            Multi-Agent RAG Synthesis
          </p>
        </div>

        {[
          { tag: 'arXiv:2502', label: 'Agentic Retrieval', score: '98%' },
          { tag: 'arXiv:2501', label: 'MCP Tool Use', score: '95%' },
          { tag: 'arXiv:2412', label: 'Eval Frameworks', score: '91%' },
        ].map((paper) => (
          <div
            key={paper.tag}
            className="flex items-center justify-between gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-1.5"
          >
            <div className="min-w-0">
              <p className="font-mono text-[7px] text-white/50">{paper.tag}</p>
              <p className="truncate text-[8.5px] font-medium text-white/90">
                {paper.label}
              </p>
            </div>
            <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-emerald-300">
              {paper.score}
            </span>
          </div>
        ))}
      </div>

      {/* Right Synthesized Report Panel */}
      <div className="col-span-8 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.025] p-2.5 sm:p-3">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D60044]/25 px-2 py-0.5 font-mono text-[7.5px] font-semibold uppercase tracking-wider text-[#FF85AD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" />
              Synthesized Report
            </span>
            <span className="font-mono text-[7.5px] text-white/50">14 sources · 4.2s</span>
          </div>
          <p className="mt-2 text-[10.5px] font-bold leading-snug text-white">
            Parallel Literature Synthesis &amp; Findings
          </p>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-white/15" />
            <div className="h-1.5 w-11/12 rounded-full bg-white/15" />
            <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
          </div>
        </div>

        {/* Mini visual bars representing parallel pipeline stages */}
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 border-t border-white/10 pt-2">
          {[
            { label: 'Search', pct: '100%' },
            { label: 'Synthesize', pct: '92%' },
            { label: 'Cite & Verify', pct: '96%' },
          ].map((stage) => (
            <div key={stage.label} className="rounded bg-black/35 p-1.5">
              <div className="flex items-center justify-between font-mono text-[7px] text-white/60">
                <span>{stage.label}</span>
                <span className="text-[#FF85AD]">{stage.pct}</span>
              </div>
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#D60044] to-[#FF85AD]"
                  style={{ width: stage.pct }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const C17DashboardMockup = () => (
  <div
    aria-hidden="true"
    className="relative flex h-full w-full flex-col overflow-hidden bg-[radial-gradient(circle_at_15%_15%,rgba(255,1,79,0.26),transparent_50%),linear-gradient(145deg,#0c0b10,#060609)] px-4 pb-10 pt-11 text-white sm:px-5 sm:pb-11 sm:pt-12"
  >
    {/* Top App Bar */}
    <div className="flex items-center justify-between rounded-t-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#D60044] font-mono text-[8px] font-bold text-white">
          C
        </span>
        <span className="text-[10px] font-bold tracking-tight text-white">
          C17 <span className="font-normal text-white/55">Speed-to-Lead</span>
        </span>
      </div>
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[7.5px] font-semibold text-emerald-300">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Automation Live
      </span>
    </div>

    {/* Dashboard Body */}
    <div className="flex flex-1 flex-col gap-2.5 rounded-b-xl border-x border-b border-white/10 bg-[#0a0a0f]/95 p-2.5 sm:p-3">
      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Avg Response', val: '38s', delta: '−64%', accent: true },
          { label: 'Active Leads', val: '1,248', delta: '+18%' },
          { label: 'RBAC Teams', val: '6 Roles', delta: 'Synced' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-lg border p-2 ${
              kpi.accent
                ? 'border-[#FF014F]/40 bg-[#FF014F]/10'
                : 'border-white/[0.08] bg-white/[0.03]'
            }`}
          >
            <p className="font-mono text-[7px] uppercase tracking-wider text-white/55">
              {kpi.label}
            </p>
            <div className="mt-1 flex items-baseline justify-between gap-1">
              <span className="text-[12px] font-extrabold text-white">{kpi.val}</span>
              <span className="font-mono text-[7.5px] text-emerald-300">{kpi.delta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Split: Pipeline Chart + Unified Inbox */}
      <div className="grid flex-1 grid-cols-12 gap-2">
        {/* Chart Card */}
        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] p-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[7.5px] uppercase tracking-wider text-white/60">
              Lead Velocity
            </span>
            <span className="font-mono text-[7.5px] text-[#FF85AD]">Real-time</span>
          </div>
          <svg
            viewBox="0 0 220 68"
            className="mt-1 h-12 w-full sm:h-14"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="c17Area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF014F" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#FF014F" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 54 L26 48 L52 50 L78 36 L104 40 L130 24 L156 29 L182 14 L220 10 L220 68 L0 68 Z"
              fill="url(#c17Area)"
            />
            <path
              d="M0 54 L26 48 L52 50 L78 36 L104 40 L130 24 L156 29 L182 14 L220 10"
              fill="none"
              stroke="#FF4D88"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="182" cy="14" r="3.5" fill="#fff" stroke="#FF014F" strokeWidth="2" />
          </svg>
        </div>

        {/* Unified Inbox */}
        <div className="col-span-5 flex flex-col gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.025] p-2">
          <span className="font-mono text-[7.5px] uppercase tracking-wider text-white/60">
            Unified Inbox
          </span>
          {[
            { ch: 'WA', name: 'New Inbound', st: 'Hot' },
            { ch: 'EM', name: 'Quote Reply', st: 'Auto' },
            { ch: 'SM', name: 'Follow-up', st: 'Sent' },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded bg-white/[0.04] px-1.5 py-1"
            >
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-[#FF014F]/20 px-1 font-mono text-[6.5px] font-bold text-[#FF85AD]">
                  {item.ch}
                </span>
                <span className="text-[8px] font-medium text-white/90">{item.name}</span>
              </div>
              <span className="font-mono text-[6.5px] text-emerald-300">{item.st}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const HassanPortfolioMockup = () => (
  <div
    aria-hidden="true"
    className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_72%_45%,rgba(234,88,12,0.38),transparent_48%),linear-gradient(145deg,#171412,#0c0b0d)] px-4 pb-10 pt-11 text-white sm:px-5 sm:pb-11 sm:pt-12"
  >
    <div className="flex h-full w-full flex-col rounded-xl border border-white/15 bg-[#141210]/90 p-3 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-serif text-[11px] font-bold text-white">
          Hassan<span className="text-[#ea580c]">.</span>
        </span>
        <div className="flex gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[7px] text-white/70">
          <span className="text-[#fb923c]">Home</span>
          <span>Work</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <span className="h-2.5 w-6 rounded-full bg-[#ea580c]" />
      </div>

      <div className="grid flex-1 grid-cols-12 items-center gap-3 pt-2">
        <div className="col-span-7 space-y-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#ea580c]/35 bg-[#ea580c]/15 px-2 py-0.5 font-mono text-[7px] uppercase tracking-wider text-[#fdba74]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c]" />
            Client Build
          </span>
          <p className="font-serif text-lg font-bold leading-tight text-white sm:text-xl">
            hassanmahmood<span className="italic text-[#fb923c]">.dev</span>
          </p>
          <p className="text-[8.5px] leading-snug text-white/60">
            Multi-page portfolio, voice-intro avatar, case-study modals &amp; dark/light mode.
          </p>
        </div>

        <div className="col-span-5 flex items-center justify-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#fb923c] via-[#ea580c] to-[#7c2d12] shadow-[0_0_32px_rgba(234,88,12,0.5)] sm:h-24 sm:w-24">
            <span className="font-mono text-[10px] font-bold text-white">&lt;/&gt;</span>
            <span className="absolute -left-2 top-3 rounded-full border border-white/15 bg-black/75 px-1.5 py-0.5 font-mono text-[6px] text-white">
              React
            </span>
            <span className="absolute -right-2 bottom-3 rounded-full border border-white/15 bg-black/75 px-1.5 py-0.5 font-mono text-[6px] text-white">
              Vite
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ProjectMockup = ({ id }: ProjectMockupProps) => {
  if (id === 'ai-researchflow') return <AIResearchFlowMockup />;
  if (id === 'c17-speed-to-lead') return <C17DashboardMockup />;
  if (id === 'hassan-mahmood-portfolio') return <HassanPortfolioMockup />;
  return null;
};

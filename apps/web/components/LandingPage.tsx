export default function LandingPage() {
  const workflow = [
    {
      step: 'Phase 1',
      title: 'Immutable Escrow',
      body:
        'Funder locks USDG into a Solana smart contract. Funds are sequestered, not spent, eliminating payment risk for subcontractors.',
      tone: 'verified',
      meta: 'LOCKED ON-CHAIN',
    },
    {
      step: 'Phase 2',
      title: 'Agentic Visual Audit',
      body:
        'Contractors upload geotagged, timestamped proof-of-work. The ByteProof AI Agent compares As-Built evidence against As-Designed specs with GPT-4o Vision.',
      tone: 'progress',
      meta: 'VISION + METADATA',
    },
    {
      step: 'Phase 3',
      title: 'Human-in-the-Loop Consensus',
      body:
        'The AI proposes a payout. A Human Validator performs the final cryptographic sign-off before funds can move.',
      tone: 'verified',
      meta: 'DUAL-SIGN AUTHORITY',
    },
    {
      step: 'Phase 4',
      title: 'Instant Settlement',
      body:
        'The Solana program releases the milestone payment instantly. No bank delays. No manual invoicing. No visibility lag.',
      tone: 'progress',
      meta: 'SETTLEMENT COMPLETE',
    },
  ];

  const contextGrid = [
    {
      title: 'Metadata Integrity',
      body: 'GPS, timestamp, and IPFS provenance convert a simple upload into audit-grade evidence.',
    },
    {
      title: 'Cryptographic Proof',
      body: 'Every approval is tied to a signer, account, and PDA trail that can be verified on-chain.',
    },
    {
      title: 'Agentic Oversight',
      body: 'The AI agent flags mismatches, confidence levels, and anomalies before capital is released.',
    },
    {
      title: 'Trustless Settlement',
      body: 'The blockchain becomes the single source of truth—immutable, transparent, and non-repudiable.',
    },
  ];

  return (
    <main className="min-h-screen bg-obsidian text-gray-400">
      <section className="relative overflow-hidden border-b border-gray-900">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,157,0.12),transparent_40%),radial-gradient(circle_at_bottom,rgba(0,163,255,0.10),transparent_35%)]" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-16 lg:px-8">
          <div className="mb-10 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.35em] text-brand-green/80">
            <span className="h-2 w-2 rounded-full bg-brand-green shadow-[0_0_16px_rgba(0,255,157,0.8)]" />
            audit-proof infrastructure
          </div>

          <div className="max-w-5xl">
            <div className="mb-6 inline-flex rounded-full border border-gray-800 bg-black/40 px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.45em] text-brand-blue shadow-[0_0_24px_rgba(0,163,255,0.10)]">
              secure. verify. settle.
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
              Every Byte Verified. Every Milestone Paid.
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400 md:text-xl">
              ByteProof is the Agentic Fiscal Layer for physical infrastructure.
              We turn Construction Proof into On-Chain Payouts for teams that
              need trustless settlement, not paperwork.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#workflow"
                className="inline-flex items-center justify-center rounded-xl border border-brand-green bg-brand-green px-6 py-3.5 font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(0,255,157,0.35)]"
              >
                Deploy Project Vault
              </a>
              <a
                href="#context"
                className="inline-flex items-center justify-center rounded-xl border border-gray-800 bg-white/0 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:border-brand-blue hover:text-brand-blue hover:shadow-[0_0_28px_rgba(0,163,255,0.15)]"
              >
                Explore Verified Sites
              </a>
            </div>
          </div>

          <div className="mt-20 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-gray-800 bg-black/40 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_32px_80px_rgba(0,0,0,0.55)] backdrop-blur-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-gray-500">
                  terminal / live audit stream
                </div>
                <div className="font-mono text-xs text-brand-green">
                  mainnet beta
                </div>
              </div>
              <div className="rounded-2xl border border-gray-800 bg-[#050505] p-5 font-mono text-sm leading-7 text-gray-300">
                <span className="block animate-terminalType overflow-hidden whitespace-nowrap border-r-2 border-brand-green text-brand-green">
                  SECURE. VERIFY. SETTLE.
                </span>
                <div className="mt-5 space-y-2 text-gray-500">
                  <p>&gt; escrow.status = locked</p>
                  <p>&gt; agent.confidence = 98.4%</p>
                  <p>&gt; validator.signature = pending</p>
                  <p>&gt; settlement.route = solana::usdG</p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-3xl border border-gray-800 bg-black/30 p-6 shadow-[0_0_32px_rgba(0,255,157,0.05)]">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-green">
                  verified state
                </p>
                <p className="mt-3 text-4xl font-semibold text-white">99.2%</p>
                <p className="mt-2 text-sm text-gray-500">
                  Audit confidence across all submitted milestone evidence.
                </p>
              </div>
              <div className="rounded-3xl border border-gray-800 bg-black/30 p-6 shadow-[0_0_32px_rgba(0,163,255,0.05)]">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue">
                  in-progress state
                </p>
                <p className="mt-3 text-4xl font-semibold text-white">04</p>
                <p className="mt-2 text-sm text-gray-500">
                  Live workflow phases mapped to escrow, AI audit, HITL, and
                  settlement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="workflow" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-brand-blue">
            byteproof workflow
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            A modular release system designed for high-stakes infrastructure.
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-500">
            The platform converts field evidence into audited capital movement.
            Each phase narrows uncertainty until release is mathematically and
            operationally justified.
          </p>
        </div>

        <div className="space-y-5">
          {workflow.map((item) => (
            <article
              key={item.step}
              className="group rounded-3xl border border-gray-800 bg-[#0B0B0B] p-6 transition-all duration-300 hover:border-brand-green hover:shadow-[0_0_0_1px_rgba(0,255,157,0.12),0_0_40px_rgba(0,255,157,0.10)]"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="font-mono text-xs uppercase tracking-[0.35em] text-gray-500">
                  {item.step}
                </div>
                <div
                  className={`rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.3em] ${
                    item.tone === 'verified'
                      ? 'border-brand-green/30 text-brand-green'
                      : 'border-brand-blue/30 text-brand-blue'
                  }`}
                >
                  {item.meta}
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 max-w-4xl text-gray-500 leading-7">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="context" className="border-t border-b border-gray-900 bg-[#080808]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-brand-green">
              why context matters
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
              A photo is a file. ByteProof makes it proof.
            </h2>
            <p className="mt-4 text-base leading-7 text-gray-500">
              In physical infrastructure, evidence without context creates
              disputes. ByteProof binds the file, metadata, signatures, and
              chain state into one verifiable record.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {contextGrid.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-gray-800 bg-black/30 p-6 transition-all duration-300 hover:border-brand-blue hover:shadow-[0_0_0_1px_rgba(0,163,255,0.10),0_0_40px_rgba(0,163,255,0.08)]"
              >
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-gray-500 leading-7">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl border border-gray-800 bg-black/40 p-8">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-brand-green">
              defense against disputes
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-white">
              Immutable evidence makes conflict expensive.
            </h3>
            <p className="mt-4 leading-7 text-gray-500">
              Time-stamped, GPS-locked photos stored on IPFS become a permanent
              record. When every milestone is auditable, disputes lose leverage.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-800 bg-black/40 p-8 font-mono text-sm leading-7 text-gray-300">
            <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gray-500">
              <span className="h-2 w-2 rounded-full bg-brand-green" />
              audit log / evidence chain
            </div>
            <div className="space-y-2 rounded-2xl border border-gray-800 bg-[#050505] p-5">
              <p className="text-brand-green">&gt; proof.cidr = QmXo...7jW</p>
              <p className="text-brand-blue">&gt; metadata.gps = locked</p>
              <p className="text-gray-400">&gt; agent.score = 98.4%</p>
              <p className="text-gray-500">&gt; payout.status = waiting_for_validator</p>
              <p className="animate-pulse text-white">_</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
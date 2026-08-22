import { GlassCard, GlowButton } from "@/components/ui";

/* ------------------------------------------------------------------ */
/* NEXA · Phase 1 Showcase                                             */
/* Living style sheet for the two foundation primitives. Every surface */
/* in Phases 2–4 composes from exactly these patterns.                 */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      {/* ------------------------------ Header ------------------------------ */}
      <header className="mb-14 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-nexa-primary text-base-950 shadow-glow-cyan">
            <span className="text-lg font-black">N</span>
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            NEXA
          </h1>
          <span className="rounded-full border border-nexa-cyan/30 bg-nexa-cyan/10 px-3 py-1 text-xs font-medium text-nexa-cyan">
            Phase 1 · UI Primitives
          </span>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-slate-400">
          Foundation layer: glassmorphism surfaces and glowing actions.
          All later phases compose exclusively from these primitives.
        </p>
      </header>

      {/* --------------------------- GlassCard ------------------------------ */}
      <section className="mb-16">
        <h2 className="mb-1 text-lg font-semibold text-white">GlassCard</h2>
        <p className="mb-6 text-sm text-slate-400">
          Variants, ambient glows, top accent hairline, hover lift.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <GlassCard variant="default" glow="cyan" topAccent>
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Default
            </p>
            <p className="mt-2 text-2xl font-bold tnum text-white">$12,480.55</p>
            <p className="mt-1 text-xs text-nexa-emerald">+2.4% this month</p>
          </GlassCard>

          <GlassCard variant="elevated" glow="violet">
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Elevated
            </p>
            <p className="mt-2 text-2xl font-bold tnum text-white">82 / 100</p>
            <p className="mt-1 text-xs text-nexa-violet">Resilience score</p>
          </GlassCard>

          <GlassCard variant="subtle">
            <p className="text-xs uppercase tracking-widest text-slate-500">
              Subtle
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Quiet container for feeds, lists and secondary content.
            </p>
          </GlassCard>

          <GlassCard variant="outline" hoverable>
            <p className="text-xs uppercase tracking-widest text-slate-500">
              Outline · hover me
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Transparent nested section with interactive lift.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* --------------------------- GlowButton ----------------------------- */}
      <section className="mb-16">
        <h2 className="mb-1 text-lg font-semibold text-white">GlowButton</h2>
        <p className="mb-6 text-sm text-slate-400">
          Variants across sizes, plus loading, disabled and pulse states.
        </p>

        <div className="space-y-8">
          {/* Variants */}
          <GlassCard variant="subtle" padding="lg">
            <p className="mb-4 text-xs uppercase tracking-widest text-slate-500">
              Variants
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <GlowButton variant="primary">Send Money</GlowButton>
              <GlowButton variant="secondary">Receive</GlowButton>
              <GlowButton variant="ghost">Skip for now</GlowButton>
              <GlowButton variant="success">Confirm</GlowButton>
              <GlowButton variant="danger">Cancel plan</GlowButton>
            </div>
          </GlassCard>

          {/* Sizes */}
          <GlassCard variant="subtle" padding="lg">
            <p className="mb-4 text-xs uppercase tracking-widest text-slate-500">
              Sizes
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <GlowButton size="sm" variant="secondary">
                Small
              </GlowButton>
              <GlowButton size="md" variant="secondary">
                Medium
              </GlowButton>
              <GlowButton size="lg" variant="secondary">
                Large
              </GlowButton>
              <GlowButton size="icon" variant="secondary" aria-label="Scan QR code">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <path d="M14 14h3v3h-3zM18 18h3v3h-3z" />
                </svg>
              </GlowButton>
            </div>
          </GlassCard>

          {/* States */}
          <GlassCard variant="subtle" padding="lg">
            <p className="mb-4 text-xs uppercase tracking-widest text-slate-500">
              States
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <GlowButton loading>Processing…</GlowButton>
              <GlowButton disabled>Disabled</GlowButton>
              <GlowButton pulse>Upgrade Resilience</GlowButton>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* -------------------- Composition preview (Phase 2 teaser) ---------- */}
      <section>
        <h2 className="mb-1 text-lg font-semibold text-white">
          Composition preview
        </h2>
        <p className="mb-6 text-sm text-slate-400">
          How the primitives assemble into the NEXA HOME overview row
          (static mock — data wiring arrives in Phase 2).
        </p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <GlassCard variant="elevated" glow="cyan" topAccent>
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Total balance
            </p>
            <p className="mt-3 text-3xl font-bold tnum text-white">$12,480.55</p>
            <div className="mt-6 flex gap-3">
              <GlowButton size="sm" pulse>
                Send
              </GlowButton>
              <GlowButton size="sm" variant="secondary">
                Receive
              </GlowButton>
            </div>
          </GlassCard>

          <GlassCard glow="emerald">
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Income
            </p>
            <p className="mt-3 text-3xl font-bold tnum text-nexa-emerald">
              +$4,200.00
            </p>
            <p className="mt-2 text-xs text-slate-500">Salary · Mar 01</p>
          </GlassCard>

          <GlassCard glow="rose">
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Expenses
            </p>
            <p className="mt-3 text-3xl font-bold tnum text-nexa-rose">
              −$2,864.20
            </p>
            <p className="mt-2 text-xs text-slate-500">18 transactions</p>
          </GlassCard>
        </div>
      </section>

      <footer className="mt-16 border-t border-white/5 pt-6 text-xs text-slate-600">
        NEXA · Member 2 — Frontend & UI/UX · Phase 1 complete
      </footer>
    </main>
  );
}
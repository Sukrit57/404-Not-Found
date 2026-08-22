# NEXA — Frontend

> Future-proof your money. Dark-mode fintech · glassmorphism · glowing accents.

**Owner:** Member 2 — Frontend & UI/UX
**Stack:** Next.js 14 (App Router) · React 18 · TypeScript (strict) · Tailwind CSS 3.4

---

## Getting started

Requires **Node.js ≥ 18.17**.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Project structure

```
nexa/
├── app/
│   ├── globals.css        # Dark canvas, ambient orbs, grid, utilities (.tnum)
│   ├── layout.tsx         # Root layout + metadata
│   └── page.tsx           # Phase 1 primitive showcase (living style sheet)
├── components/ui/         # Phase 1 primitives — public surface via index.ts
│   ├── glass-card.tsx     # GlassCard   — glassmorphism container
│   ├── glow-button.tsx    # GlowButton  — gradient CTA w/ neon halo
│   └── index.ts           # Barrel export: import from "@/components/ui"
├── lib/utils.ts           # cn() — clsx + tailwind-merge
├── tailwind.config.ts     # Design tokens: colors, glows, gradients, keyframes
└── ...
```

## Phase 1 primitives

### `GlassCard`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"default" \| "elevated" \| "subtle" \| "outline"` | `"default"` | Surface intensity |
| `glow` | `"cyan" \| "violet" \| "emerald" \| "rose" \| "amber"` | — | Ambient inner light source |
| `hoverable` | `boolean` | `false` | Hover lift + border brighten |
| `topAccent` | `boolean` | `false` | Gradient hairline on top edge |
| `padding` | `"none" \| "sm" \| "md" \| "lg"` | `"md"` | Built-in padding scale |

```tsx
<GlassCard variant="elevated" glow="cyan" topAccent>
  <p>Total balance</p>
</GlassCard>
```

### `GlowButton`

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger" \| "success"` | `"primary"` | Gradient variants get a neon halo |
| `size` | `"sm" \| "md" \| "lg" \| "icon"` | `"md"` | Icon-only square via `"icon"` |
| `loading` | `boolean` | `false` | Spinner + `aria-busy` + blocks presses |
| `pulse` | `boolean` | `false` | Breathing halo — one hero CTA per view |
| `fullWidth` | `boolean` | `false` | Stretch to parent width |
| `leftIcon` / `rightIcon` | `ReactNode` | — | Hidden while loading |

```tsx
<GlowButton variant="primary" pulse onClick={openSendModal}>
  Send Money
</GlowButton>
```

## Roadmap

- [x] **Phase 1** — UI Primitives (`GlassCard`, `GlowButton`)
- [ ] **Phase 2** — Wallet Interface (NEXA HOME): overview tiles, Resilience Gauge,
      Send/Receive/Scan/Pay-Bills triggers, transactions feed
- [ ] **Phase 3** — Badge, Modal, StatsTile primitives *(in progress alongside Phase 2)*
- [ ] **Phase 4** — Future Interface & Simulation Dashboards: sliders, charts,
      Digital Twin dashboard, Money Domino visualization, "WHAT IF?" timeline simulator

## Conventions

- Import primitives only from `@/components/ui` (barrel) — never deep-import.
- All colors/glows/animations live in `tailwind.config.ts`; do not hardcode hex values in components.
- Use `.tnum` for any numeric display to keep digits from jittering.
- Server Components by default; add `"use client"` only for interactivity.
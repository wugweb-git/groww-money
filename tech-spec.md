# Tech Spec — Grow Money Redesign

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0.0 | UI framework |
| react-dom | ^19.0.0 | React DOM renderer |
| gsap | ^3.12.7 | Core animation engine, timelines, tweens |
| lenis | ^1.3.0 | Smooth scroll (free alternative to ScrollSmoother) |
| react-countup | ^6.5.3 | Animated number counters (stats, percentages) |
| tailwindcss | ^3.4.0 | Utility-first CSS |
| autoprefixer | ^10.4.0 | PostCSS plugin |
| postcss | ^8.4.0 | CSS processing |
| typescript | ^5.7.0 | Type checking |
| @types/react | ^19.0.0 | React type definitions |
| @types/react-dom | ^19.0.0 | React DOM type definitions |
| vite | ^6.3.0 | Build tool / dev server |
| @vitejs/plugin-react | ^4.4.0 | Vite React plugin |

**GSAP plugins used (all free, bundled with gsap):** ScrollTrigger, SplitText

**Notable exclusions:**
- jQuery — not needed; native JS/React handles all interactions
- Three.js / R3F — no WebGL/3D scenes required; the "3D marquee" is CSS `perspective` + `rotateX`
- react-fast-marquee — custom CSS animation is sufficient and matches the 3D perspective requirement
- react-accessible-accordion — custom implementation needed for GSAP-driven height animation and design-specific styling
- imagesloaded / masonry — no masonry or image-grid layout; assets are background images and inline SVGs

---

## Component Inventory

### Layout

| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| Navigation | Custom | Global (1 instance) | Fixed header with scroll-triggered backdrop blur. Mobile hamburger overlay. |
| Footer | Custom | Global (1 instance) | 4-column grid, collapses to stacked on mobile. |
| WhatsAppButton | Custom | Global (1 instance) | Fixed-position FAB, appears after hero scrolls out. |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Full-viewport. Radial gradient blob (CSS), growth projection card with float animation. |
| PartnersMarquee | Custom | 3D CSS perspective wrapper + infinite CSS translateX loop. Partner logos as inline SVGs. |
| AboutSection | Custom | 3-column card grid on light background. |
| ExpertiseSection | Custom | 3×2 service card grid with hover-reveal gradient accent bar. |
| MarketIntelligenceSection | Custom | Dark background. 3 comparison cards + dual scroll-driven bar charts. |
| PerformanceSection | Custom | Pinned scroll section with horizontal comparison bars. |
| TrustBandSection | Custom | Full-width dark band with cityscape background and count-up stats. |
| FAQSection | Custom | Accordion with GSAP height animation. |
| CTABannerSection | Custom | Rounded dark panel with background image. |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| SectionLabel | Custom | Hero, About, Expertise, Market Intel, Performance, Trust Band, FAQ | Caption-style label with optional left rule. |
| PrimaryButton | Custom | Hero, CTA Banner, Footer | Blue fill with arrow icon. |
| SecondaryButton | Custom | Hero, CTA Banner | Outlined transparent variant. |
| IconContainer | Custom | About, Expertise, Market Intel | 48×48 rounded wrapper for SVG icons. |
| ServiceCard | Custom | ExpertiseSection (×6) | White card with hover-reveal gradient top bar. |
| InfoCard | Custom | AboutSection (×3), MarketIntelligenceSection (×3) | Glass/frosted card variant for dark bg. |
| ScrollReveal | Custom | All sections | Wrapper component applying consistent fade-up entrance via ScrollTrigger. |
| SplitTextReveal | Custom | Hero headline | Character-level GSAP SplitText reveal animation. |
| AnimatedBarChart | Custom | MarketIntelligenceSection, PerformanceSection | Horizontal bars with scroll-driven scaleX fill + count-up labels. |

### Hooks

| Hook | Purpose |
|------|---------|
| useScrollReveal | Registers ScrollTrigger batch for `.reveal-up` elements within a section. |
| useLenis | Initializes and exposes Lenis instance for smooth scrolling. Connects Lenis ticker to GSAP ScrollTrigger. |

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Hero page load sequence | GSAP timeline | Single master timeline: gradient fade → label slide → headline word stagger → subheadline → trust badges → CTAs → card entrance → bar height stagger. All sequenced via position parameters. | High |
| Hero radial gradient drift | CSS @keyframes | `translateX(-30px) translateY(20px)` over 20s, alternate infinite. Pure CSS, zero JS cost. | Low |
| Growth card float | CSS @keyframes | `translateY(-8px ↔ 8px)` over 6s, alternate infinite. | Low |
| Hero parallax blob | GSAP ScrollTrigger | `data-speed` attribute on blob element; ScrollTrigger scrub moves at 0.5× scroll speed. | Low |
| Headline character reveal | GSAP + SplitText | SplitText splits "₹10 Lakhs" and "₹45 Lakhs" into chars. Stagger chars from `opacity:0, y:20` with 0.03s stagger. Fires once via ScrollTrigger. | Medium |
| Nav scroll backdrop | GSAP ScrollTrigger | Tween navbar bg color and border opacity on scroll past 100px. `toggleActions: "play none none reverse"`. | Low |
| Nav entrance | GSAP | `translateY(-100%) → 0` over 0.6s, power3.out, delayed 0.5s. | Low |
| Partners 3D marquee | CSS @keyframes | Container has `perspective:1000px; rotateX(-8deg)`. Inner track `translateX(0 → -50%)` over 30s linear infinite. Hover pauses via `animation-play-state`. | Medium |
| Section entrance (global) | GSAP ScrollTrigger | Reusable ScrollTrigger.batch on `.reveal-up` class: `translateY(40px), opacity:0 →` origin with 0.1s stagger, power3.out, 0.8s. Trigger at 80% viewport. | Low |
| Section label entrance | GSAP ScrollTrigger | `translateX(-20px), opacity:0 →`, 0.6s, power2.out. Trigger at 85%. | Low |
| About cards stagger | GSAP ScrollTrigger | Batch fade-up with 0.15s stagger. | Low |
| Service cards stagger + hover accent | GSAP ScrollTrigger + CSS | Entrance: batch fade-up 0.08s stagger. Hover: CSS `scaleX(0→1)` on gradient pseudo-element. Card lift via CSS `translateY(-6px)`. | Medium |
| Market Intel comparison cards | GSAP ScrollTrigger | Batch fade-up 0.12s stagger. Featured card adds `scale(0.97→1)`. | Low |
| Bar chart scroll-driven fill | GSAP ScrollTrigger (scrub) | Each bar: `scaleX(0→1)`, transform-origin left, scrubbed over 300px scroll distance. Bars stagger 0.1s in timeline. Percentage text counts up via `snap` tween synced to bar progress. | High |
| Performance pinned section | GSAP ScrollTrigger (pin + scrub) | Pin section for 500px. Scrubbed timeline: bars fill left-to-right with 0.08 stagger. Grow Money bar glow pulse (boxShadow expand/contract keyframe) fires at timeline end. | High |
| Stats count-up | react-countup | Triggered by ScrollTrigger `onEnter`. Duration 1.5–2s, easing via `easingFn`. | Low |
| Trust band entrance | GSAP ScrollTrigger | Stats count-up at 70% viewport. Tagline `translateX(30px), opacity:0 →` 0.3s after stats. | Low |
| FAQ accordion | GSAP | `gsap.to` on answer container height: `0 → scrollHeight`, 0.4s power2.out. Chevron `rotation: 0 → 180`. Question color tween to Brand Blue. Reverse on close. | Medium |
| CTA panel entrance | GSAP ScrollTrigger | Panel `translateY(60px), opacity:0 →` 1s power3.out. Inner headline words stagger 0.1s after. Buttons fade up 0.3s after. | Medium |
| Footer columns stagger | GSAP ScrollTrigger | `translateY(30px), opacity:0 →` with 0.1s stagger. | Low |
| WhatsApp button entrance | GSAP ScrollTrigger | Fades in (`opacity:0, scale:0.8 →`) when hero scrolls out of view. `toggleActions` for show/hide. | Low |

---

## State & Logic Plan

### Lenis ↔ GSAP ScrollTrigger Bridge

Lenis must drive GSAP's scroll position. On Lenis init, call `ScrollTrigger.scrollerProxy()` or use `lenis.on('scroll', ScrollTrigger.update)` to keep ScrollTrigger in sync with Lenis's smoothed scroll position. This is a one-time setup in the `useLenis` hook at app root level.

### Hero Load Sequence Orchestration

A single GSAP master timeline created on mount (in a `useLayoutEffect`) sequences all hero entrance animations. The timeline is non-reversible (plays once on load). On mobile or `prefers-reduced-motion`, skip the timeline and show all elements immediately. The master timeline uses `position` parameters (absolute delays) rather than relative chaining to ensure precise timing alignment between left-column text and right-column card.

### Scroll-Driven Bar Charts: Data-to-Animation Binding

Both Market Intelligence and Performance sections use animated horizontal bars. Each bar needs:
- A final percentage value (from content data) that drives both the `scaleX` target and the label count-up
- A scroll progress value (0→1) that maps to `scaleX` via scrub
- A percentage label that updates in real-time during the scroll-scrub

Implement as a reusable `AnimatedBarChart` component that accepts a data array (`{ label, value, color }[]`). The component creates a GSAP timeline with ScrollTrigger scrub internally. For the count-up labels, use `gsap.to` with a proxy object and an `onUpdate` callback that writes to a ref (not React state, to avoid re-renders during scroll). This pattern applies to ~11 bars across both chart sections.

### FAQ Accordion: Single-Open with GSAP Height

Track active index in React state. On state change, GSAP animates the outgoing answer closed (`height→0`, `rotation:0`) and incoming answer open (`height→auto`, `rotation:180`). Use `gsap.to` with explicit `height: "auto"` for the open animation and `height: 0` for close. Because GSAP cannot tween to `"auto"` directly in all cases, measure `scrollHeight` and tween to that pixel value. Only one item open at a time (clicking open item closes it).

### Performance Section: Pinned Scroll Timing

The Performance section uses ScrollTrigger `pin: true` with `scrub: true` over 500px of scroll distance. The pinned timeline contains all 6 comparison bars filling sequentially. The "Grow Money" bar's glow pulse is a CSS keyframe animation triggered by adding a class when that bar's timeline position completes. Use a timeline callback (`onComplete` at the Glow Money bar's position) to toggle the class.

### Responsive Animation Gating

On viewports <768px: disable all pinned sections (Performance un-pins, becomes normal flow with simple fade-in bars), disable SplitText reveals (headlines render as static text), and reduce stagger counts. Implement via a `useMediaQuery` hook that returns breakpoint state. Animation setup code checks this state before creating complex ScrollTriggers.

### Reduced Motion

Detect `prefers-reduced-motion: reduce` via `window.matchMedia` at app initialization. When active: Lenis is disabled (native scroll), all ScrollTrigger scrub animations become simple one-time fade-ins, SplitText is skipped, CSS keyframe animations are removed, count-up numbers display final value immediately. Store the flag in a React context for global access by all animation hooks.

---

## Other Key Decisions

**No shadcn/ui components.** The design is fully custom with no standard UI patterns (forms, tables, dialogs, dropdowns) that would benefit from shadcn primitives. All components (buttons, cards, accordion) are custom-built to match the design's exact styling and animation requirements.

**SVG icons as inline React components.** All 22 icons (shield-check, users, trending-up, etc.) are implemented as small React components returning inline `<svg>` elements. This avoids an icon library dependency, ensures exact 1.5px stroke weight and brand-color fill, and allows GSAP to target individual SVG paths if needed for future animation.

**No component library for marquee.** The partners marquee uses a hand-rolled CSS animation with duplicated logo nodes for seamless infinite loop. This is necessary because the 3D perspective (`rotateX(-8deg)`) and pause-on-hover requirements are not supported by react-fast-marquee's API.

**Count-up labels in bar charts use ref-based DOM updates, not React state.** During a scrubbed scroll animation, updating React state 60×/second would cause performance issues. The `AnimatedBarChart` component writes percentage text directly to DOM refs inside `gsap.onUpdate` callbacks.

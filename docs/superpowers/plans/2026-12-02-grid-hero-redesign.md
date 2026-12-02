# Grid Hero Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a reference-matched grid hero with Danica's ribbon identity, string-drawn tagline, and full-width project grid.

**Architecture:** Keep the static site and current renderer. Add semantic hero markup and an inline SVG presentation layer for the tagline, then express layout and motion in `project-rail.css`; no new runtime dependency is needed.

**Tech Stack:** HTML, CSS, vanilla JavaScript, SVG, Node contract tests.

**Spec:** `docs/superpowers/specs/2026-12-02-grid-hero-redesign.md`

## Global Constraints

- Preserve the project/experiment tab behavior, source aspect ratios, project order, and mobile source order.
- Preserve a `prefers-reduced-motion` fallback.
- Keep the hero's readable text available to assistive technology.
- Reuse `assets/danica-ribbon-knot.png` for favicon, navigation, and hero.

## Review Focus

- Narrow screens: hero copy and SVG tagline must not overflow.
- Reduced motion: animated letters must be fully visible without animation.
- Favicon/navigation asset: transparent PNG must remain uncropped and legible.
- Desktop projects: full-width columns must keep balanced gutters and compact captions.
- Existing tab switching: no regression in selected state, keyboard access, or animation.

---

### Task 1: Brand asset and hero structure

**Files:**
- Create: `assets/danica-ribbon-knot.png`
- Modify: `index.html`
- Test: `tests/project-grid.test.mjs`

**Interfaces:**
- Produces: `.hero-grid-mark`, `.hero-string-tagline`, `.hero-string-tagline-accessible`, and `.hero-string-tagline-svg` hooks.

- [ ] Write failing assertions for the shared ribbon asset, favicon/navigation references, hero mark, accessible tagline, and SVG text.
- [ ] Run `node tests/project-grid.test.mjs` and confirm failure.
- [ ] Copy the supplied transparent PNG and implement semantic hero markup.
- [ ] Run the contract test and confirm the task passes.

### Task 2: Reference-matched layout and string motion

**Files:**
- Modify: `css/project-rail.css`
- Modify: `index.html`
- Test: `tests/project-grid.test.mjs`

**Interfaces:**
- Consumes: Task 1 hero hooks.
- Produces: full-viewport grid hero, traced-letter animation, reduced-motion state, and full-width project grid.

- [ ] Write failing assertions for the grid background, hero sizing, SVG stroke animation, reduced-motion rule, and unbounded project grid.
- [ ] Run the contract test and confirm failure.
- [ ] Implement the reference-locked layout and motion with CSS keyframes and exact-property animation declarations.
- [ ] Remove `desk-decor.js` from the homepage and bump cache versions.
- [ ] Run contract and syntax checks.

### Task 3: Documentation and visual verification

**Files:**
- Modify: `AGENTS.md`

**Interfaces:**
- Consumes: completed hero and grid behavior.

- [ ] Update the living design and file documentation.
- [ ] Verify desktop and mobile viewports, reduced-motion behavior, project/experiment switching, media loading, and console logs.
- [ ] Run `node tests/project-grid.test.mjs`, `node --check js/project-rail.js`, and `git diff --check`.
- [ ] Commit and push the verified change to `main`.


# Project Grid Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage's horizontal project rail with a reference-matched responsive two-column grid, preserve Danica's switching interaction, and add Bean with the Blueberry demo.

**Architecture:** Keep the existing static renderer in `js/project-rail.js`, but change its card markup and remove the scroll-to-horizontal translation code. Let `css/project-rail.css` own a responsive two-column grid with per-card aspect ratios and reference-style captions; continue using the existing category-switch state machine.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, local MP4/JPG/PNG assets

**Spec:** `docs/superpowers/specs/2026-11-19-project-grid-redesign.md`

## Global Constraints

- No build step or new dependency.
- Preserve PROJECTS/EXPERIMENTS indicator motion and reduced-motion fallback.
- Preserve Moldable's `moldable.kitchen` and `build vlog` links.
- Preserve canonical and social metadata for `danicahartawan.work` and the exact title `Danica's desk`.
- Keep all existing non-project sections and interactions intact.
- Update `AGENTS.md` whenever structure, interactions, or media mappings change.

## Review Focus

- At 1200px+, the grid has two columns without overflow or stretched media.
- At 560px and below, cards collapse to one column in source order.
- Hidden category cards consume no grid space and cannot receive pointer or keyboard interaction.
- Rapid repeated tab clicks do not leave both categories hidden or the switch lock stuck.
- Reduced-motion users get an immediate category switch without transform animation.

---

### Task 1: Media mapping and project data

**Files:**
- Create: `assets/projects/bean.mp4`
- Modify: `js/project-rail.js`

**Interfaces:**
- Consumes: existing project data objects and local MP4 assets.
- Produces: project objects with `name`, `description`, `media` or `image`, `poster`, `scope`, optional `links`, and `layout`.

- [ ] Copy the local/Drive Blueberry demo into `assets/projects/bean.mp4` and map the other newer videos to their corresponding project assets without deleting user originals.
- [ ] Add Bean to the project data and assign explicit layout/aspect-ratio hooks to all project cards.
- [ ] Update generated card markup to expose a media figure plus a compact project-name/category caption row while retaining descriptions and links.
- [ ] Run a static asset-reference check and confirm every generated source path exists.

### Task 2: Responsive reference grid

**Files:**
- Modify: `css/project-rail.css`
- Modify: `js/project-rail.js`

**Interfaces:**
- Consumes: card `layout` hooks and existing `is-hidden` / switching classes.
- Produces: a two-column desktop grid, one-column mobile grid, mixed media ratios, and stable category transitions.

- [ ] Replace sticky horizontal-rail geometry with a normal-flow two-column grid matching the reference density and gutter.
- [ ] Add card media sizing and title/category caption styling, preserving real media aspect ratios through explicit hooks.
- [ ] Remove scroll-distance measurement, scroll translation, wheel remapping, and horizontal mutation measurement code.
- [ ] Adapt switching timing so hidden cards leave grid flow before incoming cards reveal.
- [ ] Add responsive and reduced-motion rules for 560px and below.
- [ ] Run syntax checks and a DOM smoke check for both categories.

### Task 3: Documentation and visual verification

**Files:**
- Modify: `AGENTS.md`
- Modify: `index.html` only if cache-busting asset versions must change.

**Interfaces:**
- Consumes: completed layout and behavior.
- Produces: current maintenance documentation and browser evidence at wide and narrow viewports.

- [ ] Update `AGENTS.md` to describe the vertical two-column grid, Bean, media mappings, and retained switching behavior.
- [ ] Start the documented local server and inspect the page at desktop and mobile widths.
- [ ] Verify PROJECTS/EXPERIMENTS switching, indicator bounce, reduced-motion behavior, autoplay/poster fallback, About arrival, sticker board, and scheduler.
- [ ] Compare the rendered project section with the ZIP reference and fix all P0/P1/P2 visual drift.
- [ ] Run final repository checks and review the diff for unrelated changes.

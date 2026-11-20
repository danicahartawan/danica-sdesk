# Project Grid Redesign

## Intent

Reformat the homepage project and experiment presentation to closely match the two-column selected-work grid in `dhruv-portfolio.zip`, using Danica's own media and content. Preserve the surrounding Danica's Desk identity and the playful PROJECTS/EXPERIMENTS switching interaction.

## Goals

- Replace the desktop scroll-driven horizontal rail with a responsive two-column vertical grid.
- Use the reference's mixed-height media cards and compact title/category caption rows.
- Keep the existing PROJECTS/EXPERIMENTS tabs, blue sliding indicator, bounce, outgoing drift, incoming stagger, and reduced-motion behavior.
- Use the newer local/Drive project videos where they correspond to existing projects.
- Add Bean as a project using `blueberry_demo.mp4`.
- Preserve the current hero, desk objects, About section, sticker board, scheduler, footer, canonical metadata, and project/experiment ordering unless Bean is inserted.

## Non-goals

- Do not clone the reference site's navigation, hero, cat, experience section, footer, branding, metadata, or case-study pages.
- Do not introduce a framework, build step, or external runtime dependency.
- Do not redesign unrelated homepage sections.

## Constraints

- Remain a static HTML/CSS/JavaScript site.
- Preserve the existing compact editorial typography and Albert Sans captions.
- Keep Moldable's inline links.
- Keep all inactive category cards out of layout and tab order.
- Maintain accessible labels, keyboard focus, and reduced-motion fallbacks.
- Verify desktop and narrow viewports in a local browser.

## Approaches

1. **Reference-grid transplant (selected):** adapt the reference's two-column geometry, media rhythm, and caption structure inside the current site's existing project renderer and filter system. This best matches the requested format without losing Danica's site identity.
2. **Hybrid horizontal restyle:** keep horizontal scrolling and only restyle the cards. Rejected because it would not match the reference's defining vertical two-column composition.

## Design Direction and Reference Lock

- **Build target:** the selected-work section in `dhruv-portfolio.zip` / `dhruvdeora.com`.
- **Must not drift:** two balanced columns, narrow gutter, mixed media aspect ratios, edge-to-edge media, title left and category right, quiet typography, and a single-column mobile collapse.
- **Danica-owned behavior:** PROJECTS/EXPERIMENTS tabs and blue jumping indicator, staggered category transition, reduced-motion fallback, and all surrounding sections.
- **Media strategy:** use Danica's real local project and experiment videos/images. Bean uses the Blueberry demo asset under a Danica-owned filename.
- **Reject:** square-only cards, horizontal rail behavior, oversized gaps, generic rounded cards, shadows, or importing the reference site's branding.

## Content Model

Each project card keeps a name, short description, media/poster source, category metadata, optional links, and an optional aspect-ratio/class hook. The visible caption becomes a compact title/category row, with the description and optional links retained in an accessible or secondary caption treatment rather than discarded.

## Responsive and Interaction Behavior

- Desktop/tablet: two-column grid with independent mixed-height cards and a compact gutter.
- Mobile: one column in source order.
- Switching categories: outgoing visible cards fade and drift, are removed from layout, then incoming cards reveal with a gentle stagger; the indicator slides and bounces once.
- Reduced motion: category changes occur without animated movement, and autoplay media remains non-essential.

## Documentation

Update `AGENTS.md` in the same change so it describes the vertical project grid, Bean, the new media mapping, and the removal of scroll-driven horizontal rail behavior.

# Danica's Desk Portfolio

This repository contains Danica Hartawan's personal portfolio: selected projects, experiments, an about page, and the objects and ideas currently on Danica's desk.

## Keep this file current

Treat this as living documentation. Whenever the portfolio's structure, navigation, content model, interactions, or development workflow changes, update this file in the same change so it continues to describe the live site accurately.

## Local setup

- Start locally from this directory with `python3 -m http.server 8765`.
- Open `http://127.0.0.1:8765/`.
- No build step is currently required.

## Current pages and navigation

- `index.html` — homepage with intro, desk objects, project and experiment filters, a responsive two-column selected-work grid, and the in-page About section.
- `info.html` — legacy standalone copy of Danica's About content; primary navigation now jumps to `index.html#about`.
- `AGENTS.md` — the internal project-maintenance guide.
- `AGENTS.txt` — the public, plain-text, agent-readable version of Danica's portfolio.
- Primary navigation: Home, About, AGENTS.txt. About is an in-page anchor on the homepage.
- The homepage clock displays live Berkeley, California time.
- The homepage footer links to Danica's LinkedIn, Substack, YouTube, and Berkeley email.

## Design direction

- Preserve the compact editorial character of the layout.
- Keep the intro typography at its current scale; avoid oversized text and excessive whitespace.
- Use the display typeface selectively for the hero name and emphasized phrases. Keep “Danica Hartawan” in the About paragraph in the same font as the surrounding body copy.
- Preserve the short typewriter introduction on the first hero line, including the display typeface for Danica's name and reduced-motion fallback.
- Keep desk objects grouped along the outer edges so the intro remains readable.
- Keep the pen in the lower-left desk cluster and the watch in the upper-left cluster, outside the intro copy.
- Keep Nudge and the watch together in the upper-left desk cluster, and keep the folder toward the right edge without overlapping AirDrop.
- Keep inactive project/experiment cards out of the grid flow and interaction order.
- When switching PROJECTS and EXPERIMENTS, fade and drift the outgoing cards away before revealing the incoming cards with a gentle stagger. Preserve the reduced-motion fallback.
- Preserve the small blue indicator beneath PROJECTS/EXPERIMENTS; it slides to the active tab and bounces once, with a reduced-motion fallback.
- Project cards use their source media aspect ratios and compact reference-style captions: project name on the left, category metadata on the right, and the short description below.
- Desktop and tablet layouts use two independent project columns; narrow screens flatten those columns into one source-ordered list.
- The project section follows normal vertical page flow so the in-page About section arrives immediately after the selected work.

## Important files

- `css/project-rail.css` — portfolio-specific layout, typography, desk-object placement, two-column card grid, captions, switching motion, and responsive behavior.
- `js/project-rail.js` — navigation customization, Berkeley clock, project and experiment card data (including optional inline project links and layout hooks), filters, and column rendering.
- `js/desk-decor.js` — desk-object markup and reveal behavior.
- `js/scheduler-widget.js` — expandable meeting widget and the three calendar-derived suggestion slots.
- `assets/desk/` — desk-object images.
- `assets/danica-about-photo.png` — portrait used in the homepage About section and legacy About page.
- `assets/projects/` — optimized project demos and poster frames for Cady, Bean, Lucid, Luxo, Toko, Moldable, Yarn, and NVIDIA. Bean uses the Blueberry CAD demo; Moldable, Lucid, Yarn, and NVIDIA use the newer Drive-supplied landscape demos.
- `assets/experiments/` — optimized personal experiment imagery plus the YouTube demo and poster.

## Editing guidelines

- Preserve responsive behavior and verify narrow and wide viewports.
- Keep the center of the intro clear of decorative objects.
- Do not enlarge project cards unless Danica explicitly requests it.
- When changing a project, update its image, headline, link, and metadata together.
- Keep Moldable's underlined `moldable.kitchen` and `build vlog` links beside its description.
- Keep the homepage project order: Cady, Bean, Moldable, Lucid, Luxo, Toko, Yarn, NVIDIA.
- Keep the canonical URL and Open Graph/Twitter metadata pointed at `danicahartawan.work`; never reuse cloned-site titles, descriptions, icons, or preview images.
- Keep the document, Open Graph, and Twitter title exactly `Danica's desk`.
- Keep API secrets out of client-side code. The scheduling widget uses fixed calendar-derived slots and a mailto handoff; update its slot data when Danica provides a newer calendar.
- Keep scheduling-widget replies casual and lowercase. The compact launcher enters from below as a right-facing speech bubble with three animated typing dots, then expands on hover or focus to reveal “stalk me, then talk to me.” The expanded widget has no header bar, no send-arrow button, and no “type here” placeholder. Conversational replies type in gently. Meeting times appear in one chat bubble; visitors press Enter to reply with 1, 2, or 3, and “none” reshuffles alternatives before the email relay.
- Never use em dashes in scheduling-widget conversation copy.
- Keep the collapsed widget thin and text-only. Its expanded state grows sideways into a short rectangle rather than vertically into a tall chat window.
- Keep the experiment order newest/backward as: handmade journals, YouTube, accessible software/hardware freelance work, teaching, mentor, snowboarding, pottery, thesis.
- Verify visual changes in the local browser before finishing.

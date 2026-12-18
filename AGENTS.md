# Danica's Desk Portfolio

This repository contains Danica Hartawan's personal portfolio: selected projects, experiments, an about page, and the objects and ideas currently on Danica's desk.

## Keep this file current

Treat this as living documentation. Whenever the portfolio's structure, navigation, content model, interactions, or development workflow changes, update this file in the same change so it continues to describe the live site accurately.

## Local setup

- Start locally from this directory with `python3 -m http.server 8765`.
- Open `http://127.0.0.1:8765/`.
- No build step is currently required.

## Current pages and navigation

- `index.html` — homepage with a grid-backed intro and edge-grouped desk objects, project, experiment, and How I Built This filters, responsive work grids, and the in-page About section.
- `info.html` — legacy standalone copy of Danica's About content; primary navigation now jumps to `index.html#about`.
- `how-i-built-search.html` — editorial build-story page for “How I built a way to search w/o tabs,” with a sticky scroll-aware section index and responsive static case-study layout.
- `how-i-built-search.html` — compact editorial Living Lists article retained as an alternate reading view.
- `livinglist/index.html` — recovered grid-based Living Lists case study published at `/livinglist` and used by the “HOW I BUILT THIS” card.
- `AGENTS.md` — the internal project-maintenance guide.
- `AGENTS.txt` — the public, plain-text, agent-readable version of Danica's portfolio.
- Primary navigation: Home, About, AGENTS.txt. About is an in-page anchor on the homepage.
- The homepage clock displays live Berkeley, California time.
- The homepage footer links to Danica's LinkedIn, Substack, YouTube, and Berkeley email.

## Design direction

- Preserve the compact editorial character of the layout.
- Keep the full-height intro typography compact and centered over its faint square grid.
- Use Newsreader for the complete homepage intro, including Danica's name and the medium-weight emphasized sentence. Keep “Danica Hartawan” in the About paragraph in the same font as the surrounding body copy.
- Keep the first hero line static. The solid blue pixel-letter tagline reveals upward automatically on page load, without a hollow-outline phase or scroll trigger; preserve its reduced-motion fallback.
- Keep the three hero text rows evenly spaced with explicit layout gaps rather than `<br>` spacer lines.
- Preserve the hero copy about spending time at other people’s desks, studying cognition and mechanical engineering at Berkeley, and making videos.
- Use `assets/danica-ribbon-knot.png` uncropped for the favicon and top-left navigation logo; do not repeat it in the centered hero copy.
- Keep desk objects grouped around the hero edges without obscuring the centered introduction.
- Keep inactive project, experiment, and build-vlog cards out of the grid flow and interaction order.
- When switching PROJECTS, EXPERIMENTS, and HOW I BUILT THIS, fade and drift the outgoing cards away before revealing the incoming cards with a gentle stagger. Preserve the reduced-motion fallback.
- Preserve the small blue indicator beneath the three work tabs; it slides to the active tab and bounces once, with a reduced-motion fallback.
- Keep all three work filters exposed as an accessible tablist with arrow-key navigation and only the active panel available to assistive technology. The experiment masonry keeps a visually hidden source-ordered list so its chronology is not scrambled by the visual columns.
- Project cards use their source media aspect ratios and compact reference-style captions: project name on the left, category metadata on the right, and the short description below.
- Desktop and tablet layouts use two independent project columns; narrow screens flatten those columns into one source-ordered list.
- Experiments use a full-width, source-ratio masonry layout: four independent columns on desktop, two on tablet, and one source-ordered column on mobile. Keep one compact descriptive caption beneath each image or video without repeating an “EXPERIMENT” label.
- How I Built This uses the two-column work layout. External vlog cards open YouTube in a new tab; case-study cards navigate to their internal story page. Keep all entry data grouped in `js/project-rail.js`.
- The project section follows normal vertical page flow so the in-page About section arrives immediately after the selected work.

## Important files

- `css/project-rail.css` — portfolio-specific layout, grid-backed hero, Newsreader typography, string-writing motion, full-width two-column projects, experiment masonry, captions, switching motion, and responsive behavior.
- `js/portfolio-layout.js` — tested responsive column counts, round-robin masonry distribution, and hero typewriter text splitting.
- `js/project-rail.js` — navigation customization, Berkeley clock, project and experiment card data (including optional inline project links, source dimensions, and layout hooks), filters, and responsive column rendering.
- `css/build-story.css` and `js/build-story.js` — editorial case-study styling and scroll-aware section navigation for the static How I Built This story page.
- `assets/danica-ribbon-knot.png` — shared transparent brand mark used by the favicon, navigation, and hero.
- `js/desk-decor.js` — desk-object markup and reveal behavior.
- `js/scheduler-widget.js` — expandable meeting widget and the three calendar-derived suggestion slots.
- `assets/desk/` — desk-object images.
- `assets/danica-about-photo.png` — portrait used in the homepage About section and legacy About page.
- `assets/projects/` — optimized project demos and poster frames for Blueberry, Bean, Lucid, Luxo, Toko and Nudge, Moldable, Yarn, and NVIDIA. Blueberry uses the CAD demo, Bean uses the research-launcher demo, and NVIDIA uses the Jupyter-window demo.
- `assets/experiments/` — optimized personal experiment imagery plus the YouTube demo and poster.

## Editing guidelines

- Preserve responsive behavior and verify narrow and wide viewports.
- Keep the center of the intro clear of decorative objects.
- Do not enlarge project cards unless Danica explicitly requests it.
- When changing a project, update its image, headline, link, and metadata together.
- Keep Moldable's underlined `moldable.kitchen` and `build vlog` links beside its description.
- Keep the homepage project order: NVIDIA, Blueberry, Moldable, Lucid, Bean, Luxo, Toko and Nudge, Yarn.
- Keep the canonical URL and Open Graph/Twitter metadata pointed at `danicahartawan.work`; never reuse cloned-site titles, descriptions, icons, or preview images.
- Keep the document, Open Graph, and Twitter title exactly `Danica's desk`.
- Keep API secrets out of client-side code. The scheduling widget uses fixed calendar-derived slots and a mailto handoff; update its slot data when Danica provides a newer calendar.
- Keep scheduling-widget replies casual and lowercase. The compact launcher enters from below as a right-facing speech bubble with three animated typing dots, then expands on hover or focus to reveal “stalk me, then talk to me.” The expanded widget has no header bar, no send-arrow button, and no “type here” placeholder. Conversational replies type in gently. Meeting times appear in one chat bubble; visitors press Enter to reply with 1, 2, or 3, and “none” reshuffles alternatives before the email relay.
- Never use em dashes in scheduling-widget conversation copy.
- Keep the collapsed widget thin and text-only. Its expanded state grows sideways into a short rectangle rather than vertically into a tall chat window.
- Keep the experiment order newest/backward as: Ferry Building architecture project, Parkinson’s phone case, rebuilt 3D printer, handmade journals, YouTube, accessible software/hardware freelance work, teaching, mentor, snowboarding, pottery, thesis.
- Verify visual changes in the local browser before finishing.

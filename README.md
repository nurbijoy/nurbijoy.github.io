# nurbijoy.github.io

Personal website of **Nur Mohammad Bijoy**: projects, research, advanced skills, interests and live open-source activity.

**Stack:** React 19 · TypeScript 7 · Vite 8 · Tailwind CSS v4 (+ hand-written CSS) · Recharts · d3-force · Motion · Vitest

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # typecheck + tests + production build (what CI runs)
```

## Editing content

All content is typed data in [`src/data`](src/data). No component needs touching to change what the site says.

| To change… | Edit | Notes |
| --- | --- | --- |
| Name, tagline, roles, links | `site.ts` | Profile, quick facts and navigation. |
| Projects | `projects.ts` | Twelve real apps with branded covers, platform labels, features and shareable project posts. `download` adds a versioned APK/installer button; `repo` is for public repositories only. |
| Publications / talks | `publications.ts` | Cards, timeline, abstracts, links and a generated BibTeX **Cite** button. Leave `[]` for an empty state. |
| Research directions + concept map | `research.ts` | The constellation chart is drawn from `graphNodes` / `graphLinks`. |
| Skills | `skills.ts` | Only skills at `MIN_LEVEL` (Advanced) or above are ever shown. |
| Interests | `interests.ts` | |
| Showcase page (live projects) | `showcase.ts` | Lives on its own page at `/showcase/` (`showcase/index.html`, `src/showcase/main.tsx`). Each entry needs a matching demo in the `demos` map of `src/components/showcase/ShowcasePage.tsx`. Map components are in `src/components/showcase/`. The BUET Campus Explorer (`#buet-campus-map`) loads on demand; landmark content is in `buetCampus.ts`. |

**BUET Campus Explorer.** Switch between a genuine Three.js 3D campus model and a 2D map. The controls offer orbit and walk modes ("Walk here" starts on foot, facing the chosen place), daylight and evening lighting, landmark search and categories, and a hands-free virtual tour that plays on the map. Every place has a shareable link (`#buet-campus-map/<place>`). Labels are laid out without collisions and hide behind buildings. Only BUET is shown: buildings inside OpenStreetMap's BUET boundary (`way/750974415`) are kept, except 57 that belong to neighbours. Four are named so in OSM; 53 were identified by checking Google Maps place labels against the footprints (staff colony, Azimpur girls' school, health institute, post office, shops and private houses). The excluded groups are listed in the header of `src/data/buetCampus.ts`. Roads are clipped to the boundary and neighbouring grounds are dropped. The full OSM snapshot stays downloadable at `public/maps/buet-campus.osm`. The seven photographed buildings take their façade colours from the dated reference photos. The architectural visualization uses mapped OpenStreetMap footprints; street lamps are illustrative. Building heights, facade details, and materials are estimates unless supported by a cited source; the model is not a surveyed reconstruction.

**Placeholder content.** Anything marked `sample: true` renders with a visible *Sample* tag so invented content can never pass as real. Skills, interests, research directions and the three publications still contain samples. Projects and the GitHub section use real data.

**Project covers and downloads.** Original app icons and product imagery live in `public/projects/`. `ProjectCover` combines these with project-specific illustrations using the existing theme tokens. Screenshots and design previews are labelled accurately. Each project opens a shareable, full-screen post at `/#projects/<id>` and can be found through project search, category filters, or the command palette. On larger screens the artwork, features and story appear side by side; smaller screens use section buttons to keep the post within the viewport. Download and sharing controls stay visible in the footer. Available Android releases live in `public/downloads/`; Lite PDF links to its public GitHub release. Apps without a verified release show an availability note. The source evidence, release metadata and hashes are recorded in [`docs/projects.md`](docs/projects.md). Never substitute a debug APK for a public release.

## Architecture

- **Content / presentation split.** `src/data` (typed content) → `src/components` (sections, charts, ui) → `src/lib` (pure logic: GitHub binning, BibTeX, formatting) → `src/hooks`.
- **Design tokens** live in `src/index.css` (`:root` for light, `[data-theme='dark']` for dark) and are exposed to Tailwind through `@theme inline`, so every utility re-themes live. Light and dark are separately selected, not an automatic flip.
- **Charts** use one fixed categorical order (orange → blue → aqua) that was validated for colour-blind separation in both themes, a single-hue sequential ramp for magnitude, and a chart/table twin on every card.

## Fast, reliable, scalable

- **Code-split** heavy sections (Recharts, d3) into lazy chunks, warmed after first interaction. Charts mount only when scrolled into view and animate then.
- **Failure isolation.** Every lazy section and every chart sits in its own error boundary; a failed chunk offers a reload instead of a blank page.
- **GitHub data** has an 8 s timeout, a 30 min cache, and falls back to the last saved copy, so the rate limit (60 req/h per IP) can't break the page.
- **Cheap hero.** The dot grid is painted once into a cached bitmap; each frame draws only the pointer glow, the scan band and the data packets. The block-hash strip is a CSS transform, so it costs no JavaScript. (A live in-browser blockchain widget was tried and removed: too tall and too heavy.)
- **No layout shift from fonts.** The two critical fonts are preloaded, and the fallbacks are Arial rescaled to the real fonts' measured metrics, so the web-font swap moves nothing (headline box 317 px vs 317 px).
- **Measured on the production build** (localhost, unthrottled): FCP/LCP well under a second, no long tasks in steady state, ~59 fps under pointer interaction, worst frame 40 ms.
- **Accessible.** Skip link, visible focus, keyboard-operable palette and dialogs with focus trapping, `prefers-reduced-motion` respected, WCAG AA contrast verified for every text pair in both themes.
- **Tested.** `npm test` covers the data layer's integrity (unique ids, valid graph edges, advanced-only skills), heatmap binning, BibTeX and formatting, plus a rule that the graduate programme is never named.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml` (typecheck → tests → build → GitHub Pages). In the repo's **Settings → Pages**, set **Source** to **GitHub Actions** once. `ci.yml` runs the same checks on branches and pull requests.

Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> on the site for the command palette.

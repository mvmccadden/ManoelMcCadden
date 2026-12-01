# Website Modernization Plan

## Goals

- Move the portfolio to a componentized, data-driven Astro site.
- Keep content in structured JSON/Markdown files instead of duplicated HTML.
- Preserve the current public URLs and the `mvmc.dev` redirect.
- Build and verify locally in `v2/` before replacing the live site.
- Keep the editing workflow friendly to Neovim and VS Code.
- Add a local-only content dashboard at `/studio`.

## Non-goals for now

- No production admin panel or remote CMS.
- No full redesign during the migration.
- No per-project detail pages yet.
- No contact form; email and social links are the contact methods.
- No GitHub Actions deployment until the v2 site is ready.

## Confirmed decisions

- **Framework**: Astro.
- **Content format**: hybrid JSON metadata + Markdown-compatible prose strings.
- **URLs**: keep `index.html`, `cs.html`, and `music.html`. Use `build.format: 'file'`.
- **Base path**: `/ManoelMcCadden`.
- **Redirect**: `mvmc.dev` stays untouched.
- **Contact**: remove the broken form; keep email, social links, and resume.
- **Featured projects**: manual `featured` flag plus `order` number.
- **Code snippets**: build-time highlighting with Shiki; no standalone public `/code/` URLs.
- **Images**: optimize through Astro's image pipeline.
- **Font**: self-host Amaranth through `@fontsource/amaranth`.
- **Studio**: Tier 1 read-only dashboard for now; re-evaluate Tier 2 later.
- **Layout**: Wii-style channel grids on CS, Sound, and the home page, with one detail page per project.
- **Naming**: the visible label is “Sound Portfolio”; “Sound” covers music and sound design without overlapping the CS audio-programming work. The URL remains `music.html` for compatibility.

## Live site and redirect notes

- The live site is served from GitHub Pages at `https://mvmccadden.github.io/ManoelMcCadden/`.
- `https://mvmc.dev/` returns a `301` to the GitHub Pages site.
- The redirect preserves paths, for example:
  - `https://mvmc.dev/cs.html` -> `https://mvmccadden.github.io/ManoelMcCadden/cs.html`
- Because of this, the new site must keep the same `.html` paths and base path.
- Canonical URLs currently point to the final GitHub Pages URL, not `mvmc.dev`.
- Making `mvmc.dev` the canonical domain would require changing the domain-forwarding setup. That is not part of this plan.

## Current status

### Phase 1 — complete

- Astro app scaffolded in `v2/`.
- Home page ported to Astro components.
- Global styles ported and cleaned up.
- Amaranth self-hosted with `@fontsource/amaranth`.
- Background and content images optimized through Astro.
- Content collections and schemas created for site, home, skills, and projects.
- Hyperfist and ARMS created as the first project JSON files.
- Nav, footer, contact, skills, featured projects, and media components created.
- Mobile menu converted to a real button with `aria-expanded`.
- Skip link, focus styles, iframe titles, and reduced-motion support added.
- Broken contact form removed.
- Basic SEO metadata (title, description, canonical, Open Graph, Twitter card) added.
- Tier 1 dev-only studio dashboard added.
- `npm run check` passes with 0 errors and 0 warnings.
- `npm run build` produces `index.html`, `cs.html`, `music.html`, `404.html`, and one page per project under `projects/`.

### Phase 2 — complete

- Migrated all CS projects to individual project JSON files.
- Migrated all music projects to individual project JSON files.
- Rendered `cs.astro` and `music.astro` from the project collection.
- Moved code snippets into `src/content/code/` and rendered them at build time with Shiki.
- Preserved the old anchors (`#HYPERFIST`, `#ARMS`, etc.) and added anchors for the other projects.
- Added `body`, `anchor`, `titleHtml`, and `cover` fields to the project schema.
- Replaced the old button/Prism code viewer with accessible `<details>` disclosures.
- Studio now reports 10 loaded projects and all content/media/code references resolving.

### Phase 5 — implemented

- CS, Sound, and home now use a shared Wii-style channel grid.
- Each project has a detail page at `projects/<slug>.html`.
- Featured home tiles are pulled from the same project data via the `featured` flag.
- Project cover art is stored locally in `src/assets/images/`.
- Hyperfist uses a designed fallback tile until real cover art is added.
- Existing anchors such as `#HYPERFIST` and `#ARMS` now land on the matching channel tile.
- Detail pages include body content, media, links, code disclosures, tags, and previous/next channel navigation.
- Old grid URLs `cs.html` and `music.html` are preserved.

## Target structure

```text
v2/
├── astro.config.mjs
├── package.json
├── public/
│   ├── favicon.ico
│   └── other/ManoelVMcCadden_Resume.pdf
├── src/
│   ├── assets/images/
│   ├── components/
│   │   ├── CodeTabs.astro
│   │   ├── Contact.astro
│   │   ├── FeaturedProjects.astro
│   │   ├── Footer.astro
│   │   ├── MediaEmbed.astro
│   │   ├── Nav.astro
│   │   ├── ProjectDetail.astro
│   │   ├── ProjectGrid.astro
│   │   ├── ProjectTile.astro
│   │   ├── ProjectTitle.astro
│   │   └── SkillsList.astro
│   ├── content/
│   │   ├── code/
│   │   ├── home.json
│   │   ├── site.json
│   │   ├── skills.json
│   │   └── projects/
│   ├── layouts/BaseLayout.astro
│   ├── lib/
│   ├── pages/
│   │   ├── projects/[slug].astro
│   │   ├── 404.astro
│   │   ├── cs.astro
│   │   ├── index.astro
│   │   └── music.astro
│   ├── scripts/site.js
│   ├── studio/
│   │   ├── Studio.astro
│   │   └── integration.mjs
│   ├── styles/global.css
│   └── content.config.ts
└── dist/
```

## Local workflow

```bash
cd v2
npm install
npm run dev
```

Local URLs:

- Site: `http://127.0.0.1:4321/ManoelMcCadden/`
- Studio: `http://127.0.0.1:4321/ManoelMcCadden/studio`

Validation and production preview:

```bash
npm run check
npm run build
npm run preview
```

Editing workflow:

1. Run `npm run dev`.
2. Open the studio to inspect content health and copy file paths.
3. Edit JSON/Markdown in Neovim or VS Code.
4. Check the local site in the browser.
5. Run `npm run check` and `npm run build` before committing.
6. Commit and push when ready.

## Content model

Collections are defined in `src/content.config.ts`:

- `site`: name, title, description, email, resume, copyright, nav, socials.
- `home`: hero text, about paragraphs, section titles.
- `skills`: skill categories and detail lines.
- `projects`: one JSON file per project.

Project fields currently include:

- `slug`, `title`, `titleAccent`, `category`
- `featured`, `order`
- `summary`, `role`
- `media` (`youtube`, `iframe`, or `image`)
- `links`, `code`, `tags`

The Wii-style grid uses:

- `summary` for the tile description.
- `featured` and `order` for placement.
- A local `cover` image, with a designed fallback when no cover exists.
- Category filtering for CS and Sound.
- Detail pages at `projects/<slug>.html`.

## Studio

The studio is injected only when Astro runs in dev mode. It is not part of the production build and must never be deployed.

Current Tier 1 features:

- Health summary for content files, projects, media, code, and resume references.
- Local page shortcuts.
- Project summary table.
- Content file inventory with modified time and size.
- JSON validity checks.
- Absolute file paths with copy buttons.
- "Open in VS Code" links.

Tier 2, if we choose it later:

- JSON editor with save-to-disk.
- Schema validation before save.
- Live preview iframe with desktop/tablet/phone widths.
- Add/remove/reorder project forms.
- Image and code uploads.
- Git diff view.

Tier 1 is intentionally read-only. Editing remains in Neovim and VS Code.

## Code snippets

- Code files live under `src/content/code/`.
- They are imported at build time and highlighted with Astro's built-in Shiki.
- They are not copied to `public/code/`, so there are no standalone code URLs.
- Any code displayed on a public page is still visible in the HTML source. "Private" means not separately exposed as downloadable files.
- Code is shown through accessible `<details>` disclosures styled like the old buttons.

## Images and fonts

- Source images live in `src/assets/images/`.
- Astro generates optimized WebP/AVIF variants at build time.
- Background images are converted to WebP with `getImage`.
- Amaranth is self-hosted from `@fontsource/amaranth` (weights 400 and 700).
- CSS still references weights 600 and 300 in places; the browser synthesizes those until the typography is cleaned up.

## SEO and accessibility

Implemented now:

- Unique title and meta description per page.
- Canonical URLs.
- Basic Open Graph and Twitter metadata.
- `lang`, viewport, theme color, favicon.
- Skip link.
- Focus-visible styles.
- Icon link labels.
- Iframe titles.
- Reduced-motion support.
- Semantic sections and heading structure.

Later:

- `@astrojs/sitemap`.
- `robots.txt`.
- JSON-LD structured data.
- Open Graph image.
- Google Search Console / Bing Webmaster submission.
- Lighthouse and axe checks in CI.
- Full contrast and keyboard audit.
- Captions/transcripts for media.

None of these require hosting beyond GitHub Pages. Making `mvmc.dev` the canonical domain is optional and is not recommended until the redirect setup is intentionally changed.

## Deployment plan

The live site stays on the current branch deployment until v2 is approved.

At cutover:

1. Add `.github/workflows/deploy.yml`.
2. Configure the workflow to build from `v2/`.
3. Run `astro check` and `astro build` in CI.
4. Upload `v2/dist/` as the Pages artifact.
5. Switch GitHub Pages source from "Deploy from a branch" to "GitHub Actions".
6. Verify `index.html`, `cs.html`, `music.html`, `404.html`, assets, and the `mvmc.dev` redirect.
7. Keep the old root files in git history; remove them only after verification.

Expected workflow benefits:

- Astro build support.
- Content schema validation before deploy.
- No generated `dist/` files committed.
- Atomic deployments.
- Reproducible installs with `package-lock.json`.
- Rollback by redeploying an earlier commit.
- Room for link, accessibility, and build checks.

## Migration phases

### Phase 1 — scaffold and home page (complete)

Status: complete. See current status above.

### Phase 2 — long pages and code snippets (complete)

- Converted all CS projects to JSON.
- Converted all music projects to JSON.
- Ported the long CS and Music pages.
- Moved code files and added Shiki highlighting.
- Preserved current anchors and links.
- Verified `npm run check` and `npm run build` pass.

### Phase 3 — studio refinement

- Re-evaluate Tier 1 vs Tier 2.
- Add editing only if the raw JSON workflow becomes annoying.
- Keep the studio dev-only.

### Phase 4 — quality pass

- Fix remaining mobile layout issues.
- Audit contrast, focus, and keyboard navigation.
- Add sitemap, robots, and JSON-LD.
- Add CI checks.

### Phase 5 — Wii-style project grid (implemented)

- Added local cover images to project data.
- Built the shared channel grid and tiles.
- Added detail pages at `projects/<slug>.html`.
- Kept `cs.html` and `music.html` as category grids.
- Preserved current URLs and old anchors.
- Home featured tiles now come from the `featured` flag instead of duplicated markup.

### Phase 6 — cutover

- Add the GitHub Actions workflow.
- Switch Pages source.
- Verify the live site and redirect.
- Remove legacy root files after verification.

## Open decisions

- When to upgrade the studio from Tier 1 to Tier 2.
- Whether to rename the internal `music` category and `music.html` URL to `sound` later.
- Whether to add real cover art for Hyperfist.
- Whether to adopt `mvmc.dev` as the canonical domain later.
- Whether to add analytics.
- Whether to add a contact form again in the future.

# Changelog

All notable changes to **README Style Lab (`my_readme`)** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.0] - 2026-12-31

Locked in **Variant #23 (`Kurohi Master Clean Final`)** as the official universal README standard and added a complete reuse toolkit (global AI agent skill, Bun CLI scaffolder, blank template, and portable prompt).

### Added
- **Reusable Agent Skill (`skill/kurohi-readme/`):** Self-contained `SKILL.md` encoding the exact Variant #23 layout rules, Kurohi `for-the-badge` palette tokens, Japanese Neo-Traditional hero art direction, bundled `TEMPLATE_README.md`, and bundled transparent-top Sumi-e wave PNG footers (`dark` & `light`).
- **Zero-Dependency Bun CLI (`cli/kurohi-readme.ts` / `kurohi-readme`):**
  - `kurohi-readme init [dir]` — Auto-detects `onpkg.json`, `package.json`, `Cargo.toml`, `pyproject.toml`, `.env.example` (with automatic secret flagging), `LICENSE`, and `git remote`, copies transparent-top Sumi-e wave footers into `assets/`, and scaffolds a clean zero-emoji Variant #23 `README.md`.
  - `kurohi-readme prompt [dir]` — Generates project-tailored Dark Obsidian & Light Washi Japanese Neo-Traditional hero banner art prompts.
  - `kurohi-readme install-skill` — Installs `skill/kurohi-readme/` globally into `~/.gemini/config/skills/kurohi-readme`.
- **Blank Canonical Starter (`TEMPLATE_README.md`):** Clean `{{PLACEHOLDER}}` starter template ready for manual or automated adoption across any repo.
- **Portable Master Prompt (`PROMPT.md`):** Copy-pasteable spec and hero banner art prompts usable in Antigravity, Zed Agent, Claude Code, Cursor, or Codex.

### Changed
- **Variant #23 (`templates/23-kurohi-master-clean/README.md`):** Removed remaining emojis from the Deep-Dive Accordion summaries so the final house template is 100% emoji-free.
- **Local Previewer (`preview/server.ts`):** Added `TEMPLATE_README.md`, `PROMPT.md`, and `CHANGELOG.md` to the Overview sidebar.

---

## [0.0.1] - 2026-12-31

Initial public release of **README Style Lab** — a curated gallery of 23 GitHub README templates, custom Japanese Neo-Traditional Ink & Watercolor artwork styled in the [Kurohi](https://github.com/aswin402/kurohi) palette, modular GFM building blocks, and a local Bun browser previewer.

### Added

#### 15 Base README Style Archetypes (`01`–`15`)
- **01 · Best-README Classic** — Full `othneildrew/Best-README-Template` anatomy with `<a id="readme-top"></a>`, reference-style `for-the-badge` shields, collapsible Table of Contents, Built With stack, Roadmap, Contributing, Acknowledgments, and back-to-top links.
- **02 · Vercel / Linear Minimal** — Adaptive dark/light wordmark with zero badge clutter, zero emojis, and calm typographic spacing.
- **03 · Bento Visual Showcase** — Full-bleed dark/light hero banner, 2×2 HTML Bento feature grid, dashboard preview, 3-step quick start, and comparison matrix.
- **04 · Terminal & Hacker CLI** — ASCII block banner, terminal preview, multi-package-manager install matrix, `jq` recipes, `<kbd>` TUI hotkeys, shell completions, and Unix exit codes.
- **05 · Engineering Blueprint** — NFR guarantees, Mermaid system topology + sequence diagrams, ADR summary table, failure-mode recovery matrix, and engineering runbook.
- **06 · Editorial Narrative** — Essay-driven thesis heading + italic pull-quote, 60-second tour, core philosophy, and explicit Non-Goals.
- **07 · Docs Hub & Portal** — Monorepo quick-nav bar, multi-package version table, categorized docs directory, and collapsible framework starters.
- **08 · Benchmark & Specs Sheet** — Headline KPI table, ASCII throughput & memory bar charts, zero-copy Mermaid execution pipeline, Big-O complexity breakdown, and reproducible benchmark flags.
- **09 · API & SDK Reference** — Copy-paste 10-second Hello World, runtime adapters, typed API cheatsheet, and deterministic in-memory testing recipes.
- **10 · Interactive Accordion** — Ultra-compact above-the-fold layout with deep-dive sections folded inside `<details>` drawers.
- **11 · Enterprise Production** — Support matrix, hardened Docker Compose & GitHub Actions CI gate, **Configuration & Secrets Contract**, SRE health/metrics endpoints, and Sigstore Cosign verification.
- **12 · Cyberpunk Neon Dark** — Custom neon dark SVG banner, cohesive `for-the-badge` shield row, and matching wave footer.
- **13 · Swiss Typographic Grid** — Adaptive monochrome specification header, numbered manual sections (`01`–`07`), strict tables, and zero emojis.
- **14 · AI & Agent-Native** — Dual-audience human + LLM layout featuring a 30-second human quick start, copy-paste agent setup prompt, MCP server JSON snippet, `onpkg.json`/`AGENTS.md`/`llms.txt` pointers, and hard invariants.
- **15 · Universal Hybrid Pro** — Balanced golden-ratio synthesis combining adaptive banners, Bento cards, Mermaid architecture, and progressive `<details>` drawers.

#### 8 Custom Kurohi Neo-Traditional Fusions (`16`–`23`)
- Built strictly around the official [**Kurohi**](https://github.com/aswin402/kurohi) palette (`#000000` OLED, `#0c090a` Obsidian, `#f3ecea` Washi, `#ff2414` Blood, `#ff4533` Crimson, `#ff8c42` Ember, `#ffd07b` Gold, `#5ee6b0` Mint, `#78dcff` Cyan, `#c482ff` Violet).
- **16 · Kurohi Master (Ukiyo-e Waves)** — Complete merge of Styles `03`, `06`, `08`, `10`, `11`, `12`, and `15` with transparent-top rising Ukiyo-e & Seigaiha wave PNG footers.
- **17 · Kurohi × Best-README** — Centered Japanese Neo-Traditional emblem paired with `othneildrew` Table of Contents, benchmarks, secrets contract, accordion drawers, and transparent-top Sumi-e `黒火` seal footer.
- **18 · Kurohi Bento + Accordion** — Clean Bento showcase above the fold with benchmarks, execution pipeline, and secrets contract folded into expandable drawers + Ukiyo-e wave PNG footer.
- **19 · Kurohi Perf & Systems** — Split emblem hero card leading with KPI tables, ASCII benchmark bars, Mermaid pipeline, secrets contract, and black-fire seismograph footer.
- **20 · Kurohi Editorial Washi** — Story-first obsidian & washi editorial showcase paired with a blood-moon mountain horizon footer.
- **21 · Kurohi Universal Signature** — Adaptable house blueprint with optional collapsible ToC and Kurohi spectrum ribbon footer.
- **22 · Kurohi Master (Sumi-e Seal)** — Exact `#16` flagship layout paired with transparent-top Sumi-e ink waves & vermilion `黒火` Hanko seal PNG footers for side-by-side comparison.
- **23 · Kurohi Master (Clean Final)** — Final polished house standard: clean banner + Kurohi `for-the-badge` header (nav row removed), emoji-free 2×2 Highlights, dual-audience **AI & Agent-Native Quick Start** (human CLI + agent prompt + MCP server JSON), Visual Benchmark Breakdown, Execution Pipeline, Configuration & Secrets Contract, Deep-Dive Accordion, and **seal-free transparent-top Sumi-e ink & watercolor wave PNG footers**.

#### Custom Artwork, Modular Kit & Local Previewer
- **Japanese Neo-Traditional Illustrated Artwork:** Square Pulse resonance-dial emblem (`logo-pulse-kurohi-emblem.jpg`), matched `1280×488` dark Obsidian & light Washi panoramic hero banners, and **6 halo-free transparent-top RGBA PNG rising wave footers** (Ukiyo-e waves, Sumi-e `黒火` seal waves, and seal-free Sumi-e waves — each in dark & translucent Washi light editions).
- **21 Bespoke Vector SVGs:** Dark/light adaptive headers, 6 Kurohi vector footers, and both standard & Kurohi OLED dashboard/terminal preview mockups.
- **Modular Mix-and-Match Kit (`COMPONENTS.md`):** Copy-pasteable GFM building blocks (theme-aware `<picture>` headers/footers, Shields.io reference strips, Bento tables, GitHub Alerts, `<details>` drawers, Mermaid blocks, and back-to-top anchors).
- **Local GitHub-Style Browser Previewer (`preview/`):** Zero-dependency Bun HTTP server (`bun preview/server.ts`) and interactive gallery (`preview/index.html`) featuring 4 live themes (**GitHub Dark**, **Kurohi OLED**, **Kurohi Washi**, **GitHub Light**), real-time `<picture>` banner/footer swapping, Mermaid rendering, GitHub Alert callouts, syntax highlighting, raw Markdown toggle, one-click Copy MD, keyboard shortcuts, and a persistent **★ Shortlist** bookmark filter.

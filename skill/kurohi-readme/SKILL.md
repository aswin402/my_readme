---
name: kurohi-readme
description: "Use whenever creating, scaffolding, rewriting, or polishing a project README.md in the user's signature Kurohi Master (Clean Final) house style. Combines dark/light Japanese Neo-Traditional Ink & Watercolor banners, Kurohi for-the-badge shields, bold editorial thesis + pull-quote, emoji-free 2x2 Highlights, dual-audience AI & Agent-Native Quick Start, Visual Benchmark Breakdown, Mermaid Execution Pipeline, Configuration & Secrets Contract, emoji-free Deep-Dive Accordion, bottom reference links, and transparent-top seal-free Sumi-e wave PNG footers."
---

# Kurohi Master (Clean Final) README Skill

Use this skill to give every repository the exact unified **Kurohi Master (Clean Final)** README identity (`aswin402/my_readme` Variant #23).

## Non-Negotiable Style Rules

1. **Zero Emojis Anywhere:** No emojis in headings, Highlights Bento cards, Quick Start, or Deep-Dive Accordion `<summary>` tags.
2. **Clean Hero Header (No Nav Bar):**
   - Line 1: `<a id="readme-top"></a>`
   - Centered `<picture>` switching `./assets/hero-dark.jpg` (`prefers-color-scheme: dark`) and `./assets/hero-light.jpg` (`prefers-color-scheme: light`).
   - Centered strip of 4–5 **Kurohi `for-the-badge` shields** (`labelColor=0d090a`) using the official Kurohi accents:
     - `blood`: `ff2414` (Release / Version)
     - `ember`: `ff8c42` (Primary Metric / Stack)
     - `gold`: `ffd07b` (Core / Stars)
     - `mint`: `5ee6b0` (CI / Storage / Status)
     - `cyan`: `78dcff` (License)
     - `violet`: `c482ff` (Optional 6th accent)
   - **No** horizontal quick-nav link bar (`Highlights • Quick Start • ...`) underneath the badges.
3. **Editorial Thesis + Pull-Quote:**
   - Immediately after `---`, lead with a sharp `### <Thesis Statement>` + italic `> *<Concrete Problem Pull-Quote>*` + a concise 2–3 sentence overview paragraph.
4. **Emoji-Free 2×2 Bento Highlights (`## Highlights`):**
   - HTML `<table>` with 2 rows × 2 columns (`width="50%" valign="top"`), clean `<h3>` titles (no emojis), concise outcome-focused `<p>` text, plus optional centered preview visual.
5. **Dual-Audience AI & Agent-Native Quick Start (`## Quick Start`):**
   - `### Human Quick Start (30 Seconds)`: Clean copy-pasteable shell commands + optional `> [!TIP]`.
   - `### For AI Coding Agents & LLMs`: `> [!NOTE]` Agent Entrypoint (`onpkg.json`, `AGENTS.md`, `docs/decisions/`), a copy-paste **One-Line Setup Prompt**, and an MCP/CLI snippet if applicable.
6. **Performance & Architecture (Evidence-Based):**
   - `## Visual Benchmark Breakdown`: Crisp ASCII horizontal bar charts (only include real measured metrics—never invent numbers; omit if the project has no benchmarks).
   - `## Why It's Fast: Execution Pipeline` (or `## Architecture & Execution Pipeline`): Clean `flowchart LR` Mermaid diagram + Stage / Complexity / Strategy table.
7. **Security & Config (`## Configuration & Secrets Contract`):**
   - `> [!CAUTION]` secret/network hygiene alert + table (`Environment Variable | Type | Default | Sensitive | Validation / Notes`) populated from real `.env.example` or config code.
8. **Emoji-Free `## Deep-Dive Accordion`:**
   - Tuck secondary depth (Commands, All Install Methods, Config File Schema, SDKs, Roadmap, Contributing, FAQ) into `<details><summary><strong>...</strong></summary>` blocks with **no emojis**.
9. **Kurohi Footer & Reference Links:**
   - Centered Kurohi tech-stack `for-the-badge` pills (`0d090a` background, Kurohi `logoColor`).
   - Subtle `<sub>` credit + license + `<a href="#readme-top">Back to top ↑</a>`.
   - Adaptive `<picture>` **transparent-top seal-free Sumi-e wave PNG footer** (`./assets/footer-kurohi-sumie-waves-dark.png` and `./assets/footer-kurohi-sumie-waves-light.png`) copied directly from this skill's `assets/` directory.
   - All `[...-shield]` and `[...-url]` reference links defined cleanly at the bottom under `<!-- MARKDOWN LINKS & IMAGES -->`.

## Japanese Neo-Traditional Hero Banner Art Direction

When the project does not yet have `./assets/hero-dark.jpg` and `./assets/hero-light.jpg`, generate fresh original banners tailored to the project (using `image-generator` when available, then crop both cleanly to `1280×488` panoramic framing with Pillow):

- **Aesthetic:** Japanese Neo-Traditional Ink & Watercolor Illustration (Ukiyo-e + Sumi-e ink painting + neo-traditional tattoo illustration). Bold expressive hand-drawn black ink outlines, intricate organic shapes, visible brushwork, dramatic contrast, natural watercolor pigment washes. Never generic clipart or stock vector.
- **Fresh Subject Rule:** Invent an original symbolic centerpiece matching THIS project's identity—do NOT repeatedly use foxes or dragons unless requested.
- **Dark Banner (`assets/hero-dark.jpg`):** Kurohi Obsidian background (`#0c090a` to `#000000`), emblem left, crisp warm ivory (`#f2ecec`) title + ash (`#c9bec0`) subtitle center, flowing Sumi-e ink waves with fiery crimson (`#ff2414`), burnt orange (`#ff8c42`), and molten gold (`#ffd07b`) trails right.
- **Light Banner (`assets/hero-light.jpg`):** Kurohi Washi vintage paper background (`#f3ecea` to `#fcfafa`) with fine double charcoal ink border, matching emblem left, crisp charcoal (`#141011`) title + ink-grey (`#5a4c4f`) subtitle center, sweeping charcoal Sumi-e & translucent crimson (`#c4160c`) / burnt orange (`#a64600`) watercolor washes right.

## Bundled Files in This Skill

- Blank starter template: `templates/TEMPLATE_README.md`
- Reusable transparent-top Sumi-e wave footers:
  - `assets/footer-kurohi-sumie-waves-dark.png`
  - `assets/footer-kurohi-sumie-waves-light.png`

## Workflow

1. Inspect the target repository (`onpkg.json`, `package.json`, `Cargo.toml`, `pyproject.toml`, `.env.example`, `LICENSE`, `git remote -v`, and source entrypoints) to gather 100% factual metadata.
2. Copy `assets/footer-kurohi-sumie-waves-dark.png` and `assets/footer-kurohi-sumie-waves-light.png` from this skill folder into `<target>/assets/`.
3. Generate or link `<target>/assets/hero-dark.jpg` and `<target>/assets/hero-light.jpg` following the Japanese Neo-Traditional art direction above.
4. Read `templates/TEMPLATE_README.md` from this skill folder and populate every section cleanly with real project facts—leaving zero unresolved `{{PLACEHOLDERS}}` and zero emojis.
5. Verify every relative asset path, internal anchor, balanced HTML tag, and reference link before finishing.

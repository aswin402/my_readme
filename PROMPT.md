# Portable AI Prompt — Kurohi Master (Clean Final)

Copy and paste the prompt below into **Antigravity**, **Claude Code**, **Cursor**, **Zed Agent**, or any AI coding assistant inside any repository to generate a README following your exact **Kurohi Master (Clean Final)** house style.

---

## Part 1 — README Generation Prompt

```text
Inspect this repository thoroughly (`onpkg.json`, `package.json`, `Cargo.toml`, `pyproject.toml`, `.env.example`, `LICENSE`, `git remote -v`, source entrypoints, tests, and docs) and write a complete, accurate `README.md` using the **Kurohi Master (Clean Final)** house standard (`https://github.com/aswin402/my_readme/blob/main/templates/23-kurohi-master-clean/README.md`).

STRICT RULES:
1. ZERO emojis anywhere in headings, Highlights cards, Quick Start, or Deep-Dive Accordion summaries.
2. Start with `<a id="readme-top"></a>` and a centered dark/light adaptive `<picture>` hero banner (`./assets/hero-dark.jpg` and `./assets/hero-light.jpg`), followed ONLY by a row of 4–5 Kurohi `for-the-badge` shields (`labelColor=0d090a`, rotating Kurohi accents: `ff2414` blood, `ff8c42` ember, `ffd07b` gold, `5ee6b0` mint, `78dcff` cyan, `c482ff` violet). Do NOT add a horizontal quick-nav link bar below the badges.
3. Follow the header divider with an editorial bold thesis heading (`### ...`) + italic blockquote pull-quote (`> *...*`) + one crisp overview paragraph.
4. Use a 2x2 HTML `<table>` for `## Highlights` (clean `<h3>` titles without emojis + concrete `<p>` outcomes).
5. Use a dual-audience `## Quick Start` with:
   - `### Human Quick Start (30 Seconds)` — copy-pasteable install/init/run commands + optional `> [!TIP]`
   - `### For AI Coding Agents & LLMs` — `> [!NOTE]` Agent Entrypoint (`onpkg.json`, `AGENTS.md`, `docs/decisions/`), a copy-paste **One-Line Setup Prompt**, and an optional MCP/CLI integration snippet where relevant.
6. Include `## Visual Benchmark Breakdown` (ASCII horizontal bar charts) and `## Why It's Fast: Execution Pipeline` (Mermaid `flowchart LR` + complexity/strategy table) whenever real metrics or architectural pipelines exist (adapt or omit benchmarks cleanly if none exist—never fabricate fake numbers).
7. Include `## Configuration & Secrets Contract` (`> [!CAUTION]` secret hygiene alert + Environment Variable / Type / Default / Sensitive / Validation table populated from real `.env.example` / config files).
8. Put deeper reference material (Commands, Install Matrix, Config Schema, Roadmap, Contributing, FAQ) inside clean, emoji-free `<details><summary><strong>...</strong></summary>` blocks under `## Deep-Dive Accordion`.
9. Finish with centered Kurohi tech-stack `for-the-badge` badges (`0d090a` fill, colored logos), a compact license + `Back to top ↑` footer line, and the adaptive transparent-top seal-free Sumi-e wave PNG footer (`./assets/footer-kurohi-sumie-waves-dark.png` & `./assets/footer-kurohi-sumie-waves-light.png`).
10. Keep all badge URLs at the bottom of the file as clean Markdown reference links (`<!-- MARKDOWN LINKS & IMAGES -->`). Never leave placeholder dummy text.
```

---

## Part 2 — Japanese Neo-Traditional Hero Banner Art Prompts

Generate fresh, original project-specific Dark (`assets/hero-dark.jpg`) and Light (`assets/hero-light.jpg`) panoramic banners (`1280×488` crop) for every new project so each repo has its own artwork while keeping the exact Kurohi artistic DNA.

### Dark Obsidian Banner (`assets/hero-dark.jpg`)

```text
Act as a world-class logo designer and professional Japanese neo-traditional illustrator.
Create a wide panoramic hero banner (16:9 with generous top/bottom margin for panoramic crop) for a GitHub README for "<PROJECT_TITLE>" (<ONE_LINE_DESCRIPTION>).

ARTISTIC STYLE — FOLLOW STRICTLY:
Japanese Neo-Traditional Ink & Watercolor Illustration inspired by Ukiyo-e artwork, Sumi-e ink painting, and neo-traditional tattoo illustration. Bold expressive hand-drawn black ink outlines, intricate layered organic shapes, visible traditional Japanese brushwork, dramatic contrast, natural watercolor pigment variations, organic hand-painted texture. NOT generic clipart, NOT stock vector, NOT cartoon.

COMPOSITION & KUROHI DARK PALETTE:
- Dark Kurohi Obsidian charcoal-black sumi-e textured background (#0c090a to #000000).
- LEFT SIDE: Original Japanese Neo-Traditional circular illustrated emblem uniquely representing <PROJECT_SUBJECT> (do NOT reuse foxes or dragons unless requested) with bold black ink outlines, burnt orange (#ff8c42), fiery crimson red (#ff2414), and warm molten gold (#ffd07b) accents.
- CENTER: Clean, razor-sharp, accurately spelled bold typography in warm washi ivory (#f2ecec) reading "<PROJECT_TITLE>" with a crisp subtitle underneath reading "<SHORT_UPPERCASE_SUBTITLE>" in warm ash grey (#c9bec0).
- RIGHT SIDE: Flowing Sumi-e charcoal ink waves and glowing crimson/burnt-orange watercolor trails sweeping to the right edge.
```

### Light Washi Banner (`assets/hero-light.jpg`)

```text
Act as a world-class logo designer and professional Japanese neo-traditional illustrator.
Create the Daylight Washi Light Mode counterpart panoramic hero banner (16:9 with generous top/bottom margin for panoramic crop) for "<PROJECT_TITLE>" (<ONE_LINE_DESCRIPTION>).

COMPOSITION & KUROHI WASHI PALETTE:
- Vintage warm Japanese washi ivory paper background (#f3ecea to #fcfafa) with delicate authentic paper fiber grain and refined double charcoal ink border lines.
- LEFT SIDE: The matching original Japanese Neo-Traditional circular emblem uniquely representing <PROJECT_SUBJECT> in bold charcoal-black ink outlines (#141011), deep vermilion crimson (#c4160c), burnt orange (#a64600), and warm ink grey watercolor washes.
- CENTER: Clean, razor-sharp, accurately spelled charcoal-black (#141011) editorial typography reading "<PROJECT_TITLE>" with a refined subtitle underneath reading "<SHORT_UPPERCASE_SUBTITLE>" in warm ink grey (#5a4c4f).
- RIGHT SIDE: Sweeping Japanese Sumi-e charcoal ink brushwork and translucent vermilion crimson & burnt-orange watercolor washes fading gracefully into the washi paper.
```

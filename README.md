<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-kurohi-pulse-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-kurohi-pulse-light.jpg">
  <img alt="README Style Lab — Kurohi Edition" src="./assets/hero-kurohi-pulse-dark.jpg" width="100%">
</picture>

<br /><br />

[![Version][version-shield]][changelog-url]
[![Templates][templates-shield]][fusions-url]
[![Kurohi Fusions][fusions-shield]][fusions-url]
[![Artwork][artwork-shield]][components-url]
[![License][license-shield]][license-url]

</div>

---

### One unmistakable README identity across every project you ship.

> *Comparing 23 GitHub README templates built around one consistent example project makes layout, hierarchy, visual weight, and typography immediately obvious—without distracting filler.*

**README Style Lab (`my_readme`)** is a curated showcase of **23 production-grade GitHub README templates** (`15` base archetypes + `8` custom [**Kurohi**](https://github.com/aswin402/kurohi) Japanese Neo-Traditional fusions), custom dark/light illustrated banners and **transparent-top rising wave PNG footers**, a modular copy-paste building blocks kit ([`COMPONENTS.md`](./COMPONENTS.md)), and a zero-dependency local Bun GitHub-style browser previewer.

---

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Apples-to-Apples Style Comparison</h3>
      <p>Every template documents the same showcase project (<strong>Pulse</strong>) with real local SVG and illustrated assets so you judge pure structure, rhythm, and craft.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Japanese Neo-Traditional × Kurohi Theme</h3>
      <p>Custom Ink &amp; Watercolor banners, emblem artwork, and halo-free transparent-top wave PNG footers tuned strictly to Kurohi OLED, Obsidian, and Washi palettes.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Local GitHub-Style Browser Gallery</h3>
      <p>Zero-install Bun preview server with sidebar navigation, live 4-theme switching (GitHub Dark/Light + Kurohi OLED/Washi), Mermaid rendering, and shortlist bookmarks.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Modular Mix-and-Match Kit</h3>
      <p>Adopt flagship <a href="./templates/23-kurohi-master-clean/README.md"><strong>#23 Kurohi Master Clean</strong></a> as-is or combine headers, badges, Bento grids, alerts, and footers from <a href="./COMPONENTS.md"><code>COMPONENTS.md</code></a>.</p>
    </td>
  </tr>
</table>

---

## Quick Start

### Human Quick Start (15 Seconds)

Use the **Kurohi Master (Clean Final)** CLI or launch the interactive 23-style gallery previewer:

```sh
git clone https://github.com/aswin402/my_readme.git
cd my_readme

# Preview all 23 README styles locally at http://127.0.0.1:4173
bun run preview

# Install the global `kurohi-readme` AI agent skill + CLI command
bun run install-skill
bun link

# Inside ANY other project repository:
kurohi-readme init          # Scaffolds Variant #23 README.md + Sumi-e wave footers
kurohi-readme prompt        # Prints custom Dark/Light Neo-Traditional hero banner prompts
```

In the browser previewer (`http://127.0.0.1:4173`):
- Press <kbd>←</kbd> / <kbd>→</kbd> to step through templates
- Press <kbd>t</kbd> to cycle **GitHub Dark → Kurohi OLED → Kurohi Washi → GitHub Light** (live-swaps `<picture>` banners, transparent-top wave footers, and Mermaid themes)
- Press <kbd>f</kbd> to star favorites into your **★ Shortlist**, or <kbd>r</kbd> to inspect Raw Markdown

> [!TIP]
> Using **Zed Editor**? Open any `.md` file, press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>, and run `markdown: open preview to the side`.

### For AI Coding Agents & LLMs

> [!NOTE]
> **Agent Reuse Workflow:** Install the bundled [`skill/kurohi-readme/`](./skill/kurohi-readme/SKILL.md) skill (`bun run install-skill`) or paste [`PROMPT.md`](./PROMPT.md) into any coding assistant. Canonical blank template: [`TEMPLATE_README.md`](./TEMPLATE_README.md).

**One-Line Adoption Prompt** *(paste into Claude Code, Antigravity, Cursor, or Zed Agent)*:

```text
Use the kurohi-readme skill (or `https://github.com/aswin402/my_readme/blob/main/PROMPT.md`) to inspect this repository, copy the transparent-top Sumi-e wave footers into assets/, generate custom Dark Obsidian & Light Washi Japanese Neo-Traditional hero banners, and write a clean emoji-free Kurohi Master (Clean Final) README.md.
```

---

## Kurohi Neo-Traditional Fusions (16–23)

Custom combinations merging **Style 03** (Bento Showcase), **Style 06** (Thesis + Pull-Quote), **Style 08** (Visual Benchmarks + Execution Pipeline), **Style 10** (Interactive Accordion), **Style 11** (Configuration & Secrets Contract), **Style 12** (`for-the-badge` shields & rising footers), **Style 14** (AI & Agent-Native Quick Start), **Style 15** (Universal Hybrid), and **`othneildrew/Best-README-Template`** — styled in the [**Kurohi**](https://github.com/aswin402/kurohi) OLED/Obsidian/Washi palette.

| # | Fusion Variant | Hero Treatment | Merged Structure | Unique Kurohi Footer |
| :---: | :--- | :--- | :--- | :--- |
| **23** | [**Kurohi Master (Clean Final)**](./templates/23-kurohi-master-clean/README.md) | Wide Dark/Light Banner + Badges Only | **Flagship standard:** Emoji-free Highlights + AI-Native Quick Start + Benchmarks + Pipeline + Secrets + Accordion | **Transparent-Top Seal-Free Sumi-e Waves PNG** (Dark/Light) |
| **16** | [**Kurohi Master (Ukiyo-e Waves)**](./templates/16-kurohi-master-fusion/README.md) | Wide Dark/Light Neo-Traditional Banner | Complete all-in-one merge (03 + 06 + 08 + 11 + 10 + 12 + 15) | **Transparent-Top Illustrated Ukiyo-e & Seigaiha Waves PNG** (Dark/Light) |
| **22** | [**Kurohi Master (Sumi-e Seal)**](./templates/22-kurohi-master-sumie-seal/README.md) | Wide Dark/Light Neo-Traditional Banner | Exact #16 layout with vermilion `黒火` seal for footer comparison | **Transparent-Top Illustrated Sumi-e Waves & `黒火` Seal PNG** (Dark/Light) |
| **17** | [**Kurohi × Best-README**](./templates/17-kurohi-best-readme-edition/README.md) | Centered Neo-Traditional Pulse Emblem | `othneildrew` ToC + About/Built With + Benchmarks + Secrets + Accordion | **Transparent-Top Illustrated Sumi-e Waves & `黒火` Seal PNG** (Dark/Light) |
| **18** | [**Kurohi Bento + Accordion**](./templates/18-kurohi-bento-accordion-pro/README.md) | Wide Dark/Light Neo-Traditional Banner | Compact Bento & Quickstart above fold; Benchmarks, Pipeline & Secrets folded | **Transparent-Top Illustrated Ukiyo-e & Seigaiha Waves PNG** (Dark/Light) |
| **19** | [**Kurohi Perf & Systems**](./templates/19-kurohi-perf-architect/README.md) | Split Emblem + Title Hero Table | Speed & KPIs first + ASCII Bars + Pipeline + Secrets + Accordion | Black-Fire Seismograph Pulse & Ticks SVG |
| **20** | [**Kurohi Editorial Washi**](./templates/20-kurohi-editorial-showcase/README.md) | Wide Dark/Light Neo-Traditional Banner | Essay narrative + Bento + Pipeline + Folded Benchmarks & Non-Goals | Blood Moon & Obsidian Mountain Ridge SVG |
| **21** | [**Kurohi Universal Signature**](./templates/21-kurohi-universal-signature/README.md) | Wide Dark/Light Neo-Traditional Banner | Balanced universal blueprint with optional collapsible ToC | Dual-Tone Kurohi Spectrum Ribbon Wave SVG |

---

## The 15 Base README Styles (01–15)

| # | Style & Preview Link | Inspiration / Vibe | Hero Style | Badges | Best For |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **01** | [**Best-README Classic**](./templates/01-best-readme-classic/README.md) | `othneildrew/Best-README-Template` | Centered logo + links | `for-the-badge` | Classic GitHub OSS familiarity |
| **02** | [**Vercel / Linear Minimal**](./templates/02-vercel-linear-minimal/README.md) | Vercel, Linear, shadcn/ui | Adaptive minimal wordmark | None | Calm, modern, design-first tools |
| **03** | [**Bento Visual Showcase**](./templates/03-bento-visual-showcase/README.md) | Modern SaaS / Product launch | Full-bleed dark/light banner | 4 curated `flat-square` | Web apps, dashboards, showpieces |
| **04** | [**Terminal & Hacker CLI**](./templates/04-terminal-hacker-cli/README.md) | Rust / Go / Unix man-pages | ASCII block banner + terminal SVG | None | CLIs, TUIs, system utilities |
| **05** | [**Engineering Blueprint**](./templates/05-engineering-blueprint/README.md) | Systems design + ADRs | Metadata strip + NFR table | Inline text specs | Backends & distributed systems |
| **06** | [**Editorial Narrative**](./templates/06-editorial-narrative/README.md) | Stripe / Basecamp essays | Bold thesis + pull-quote | None | Opinionated frameworks & indie tools |
| **07** | [**Docs Hub & Portal**](./templates/07-docs-hub-navigation/README.md) | Vite, Astro, Turborepo | Banner + horizontal nav bar | Package badges | Monorepos & multi-package frameworks |
| **08** | [**Benchmark & Specs Sheet**](./templates/08-benchmark-performance/README.md) | High-perf Rust / Zig engines | KPI metrics + ASCII bar charts | Metric `flat-square` | Compilers, parsers, fast runtimes |
| **09** | [**API & SDK Reference**](./templates/09-api-sdk-reference/README.md) | Zod, Hono, Stripe SDK | Package name + 10-line code | Compact `flat` | npm / PyPI / crates.io libraries |
| **10** | [**Interactive Accordion**](./templates/10-interactive-accordion/README.md) | Progressive disclosure | Compact logo + 1-line install | 4 compact `flat-square` | Feature-rich apps avoiding scroll fatigue |
| **11** | [**Enterprise Production**](./templates/11-enterprise-production/README.md) | SRE / DevOps / Compliance | Ops badge strip + support matrix | 6 `flat-square` ops | Self-hosted services & company repos |
| **12** | [**Cyberpunk Neon Dark**](./templates/12-cyberpunk-neon-dark/README.md) | Viral indie / bold portfolio | Custom neon SVG + wave footer | Color-matched `for-the-badge` | Eye-catching personal & hackathon repos |
| **13** | [**Swiss Typographic Grid**](./templates/13-swiss-typographic-grid/README.md) | Dieter Rams / Braun manual | Adaptive monochrome grid banner | None (zero emojis) | Timeless, ultra-clean technical identity |
| **14** | [**AI & Agent-Native**](./templates/14-ai-agent-native/README.md) | Dual Human + LLM repos | Human quickstart + MCP / `AGENTS.md` | 4 `flat-square` | Modern repos built with coding agents |
| **15** | [**Universal Hybrid Pro**](./templates/15-universal-hybrid-pro/README.md) | Golden-ratio synthesis | Adaptive banner + Bento + `<details>` | 5 curated `flat-square` | Balanced baseline across repo types |

---

## Reference Accordion

<details>
<summary><strong>Repository Structure</strong></summary>
<br />

```text
my_readme/
├── README.md                                  # Master gallery & catalog (styled after #23)
├── TEMPLATE_README.md                         # Canonical blank Variant #23 starter template
├── PROMPT.md                                  # Portable AI prompt + Neo-Traditional art briefs
├── CHANGELOG.md                               # Release history (v0.1.0+)
├── COMPONENTS.md                              # Modular copy-pasteable README building blocks
├── LICENSE                                    # MIT License
├── package.json                               # Version manifest (0.1.0), CLI bin & scripts
├── cli/
│   └── kurohi-readme.ts                       # Zero-dep Bun CLI (`init`, `prompt`, `install-skill`)
├── skill/kurohi-readme/                       # Installable global AI Agent Skill package
│   ├── SKILL.md
│   ├── templates/TEMPLATE_README.md
│   └── assets/footer-kurohi-sumie-waves-*.png
├── preview/                                   # Local Bun GitHub-style gallery previewer
│   ├── server.ts                              # Zero-dependency Bun HTTP server
│   └── index.html                             # 4-theme viewer with Mermaid, Alerts & Shortlist
├── assets/                                    # 21 SVGs, 3 illustrated JPGs, 6 transparent-top RGBA PNGs
└── templates/
    ├── 01-best-readme-classic/README.md       # ...through 15-universal-hybrid-pro/README.md
    ├── 16-kurohi-master-fusion/README.md      # Flagship Kurohi merge + Transparent Ukiyo-e Waves PNG
    ├── 17-kurohi-best-readme-edition/README.md # Kurohi x othneildrew + Transparent Sumi-e Seal PNG
    ├── 18-kurohi-bento-accordion-pro/README.md # Bento + Accordion + Transparent Ukiyo-e Waves PNG
    ├── 19-kurohi-perf-architect/README.md     # Split Emblem + Speed/Security + ECG footer
    ├── 20-kurohi-editorial-showcase/README.md # Editorial Washi + Blood Moon Ridge footer
    ├── 21-kurohi-universal-signature/README.md # Unified house blueprint + Spectrum Ribbon footer
    ├── 22-kurohi-master-sumie-seal/README.md  # Flagship Kurohi merge + Transparent Sumi-e 黒火 Seal PNG
    └── 23-kurohi-master-clean/README.md       # Final Clean Header + AI Quick Start + Seal-Free Sumi-e Waves PNG
```

</details>

<details>
<summary><strong>How to Adopt Your Chosen Style Across All Projects</strong></summary>
<br />

1. Copy [`templates/23-kurohi-master-clean/README.md`](./templates/23-kurohi-master-clean/README.md) (or your preferred variant) into your target repository.
2. Copy the dark/light transparent-top wave footers (`assets/footer-kurohi-sumie-waves-*.png`) and generate a project-specific Japanese Neo-Traditional hero banner in the same Kurohi palette.
3. Replace the static preview shields at the bottom with live GitHub Shields.io URLs (cheatsheet in [`COMPONENTS.md`](./COMPONENTS.md#2-badge-strips--live-shieldsio-cheatsheet)).
4. Keep the section cadence consistent across every repo so your GitHub profile carries one cohesive studio identity.

</details>

<details>
<summary><strong>Changelog &amp; Release Notes (<code>v0.1.0</code>)</strong></summary>
<br />

See [`CHANGELOG.md`](./CHANGELOG.md) for the full release history (`v0.0.1` → `v0.1.0`) covering all 23 templates, the global `kurohi-readme` AI skill, Bun CLI scaffolder, transparent-top PNG footers, and local previewer.

</details>

---

<div align="center">

<sub><strong>README Style Lab</strong> &middot; Version <code>0.1.0</code> &middot; <a href="./CHANGELOG.md">Changelog</a> &middot; <a href="./LICENSE">MIT License</a> &middot; <a href="#readme-top">Back to top ↑</a></sub>

<br /><br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/footer-kurohi-sumie-waves-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/footer-kurohi-sumie-waves-light.png">
  <img alt="Kurohi Sumi-e Ink & Watercolor Waves Footer" src="./assets/footer-kurohi-sumie-waves-dark.png" width="100%">
</picture>

</div>

<!-- MARKDOWN LINKS & IMAGES -->
[version-shield]: https://img.shields.io/badge/VERSION-v0.1.0-ff2414?style=for-the-badge&labelColor=0d090a
[changelog-url]: ./CHANGELOG.md
[templates-shield]: https://img.shields.io/badge/TEMPLATES-23_STYLES-ff8c42?style=for-the-badge&labelColor=0d090a
[fusions-shield]: https://img.shields.io/badge/KUROHI_FUSIONS-8_CUSTOM-ffd07b?style=for-the-badge&labelColor=0d090a
[fusions-url]: #kurohi-neo-traditional-fusions-1623
[artwork-shield]: https://img.shields.io/badge/ARTWORK-TRANSPARENT_PNGS-5ee6b0?style=for-the-badge&labelColor=0d090a
[components-url]: ./COMPONENTS.md
[license-shield]: https://img.shields.io/badge/LICENSE-MIT-78dcff?style=for-the-badge&labelColor=0d090a
[license-url]: ./LICENSE

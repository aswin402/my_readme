<!-- Kurohi Master (Clean Final) — Universal README Template (v0.1.0) -->
<!-- Replace {{PLACEHOLDERS}} or generate automatically via `kurohi-readme init` -->
<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.jpg">
  <img alt="{{PROJECT_TITLE}} — {{TAGLINE}}" src="./assets/hero-dark.jpg" width="100%">
</picture>

<br /><br />

[![Release][release-shield]][release-url]
[![CI][ci-shield]][ci-url]
[![Runtime][runtime-shield]][quickstart-url]
[![Stars][stars-shield]][stars-url]
[![License][license-shield]][license-url]

</div>

---

### {{THESIS_HEADLINE}}

> *{{PULL_QUOTE}}*

**{{PROJECT_TITLE}}** {{OVERVIEW_PARAGRAPH}}

---

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>{{FEATURE_1_TITLE}}</h3>
      <p>{{FEATURE_1_DESC}}</p>
    </td>
    <td width="50%" valign="top">
      <h3>{{FEATURE_2_TITLE}}</h3>
      <p>{{FEATURE_2_DESC}}</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>{{FEATURE_3_TITLE}}</h3>
      <p>{{FEATURE_3_DESC}}</p>
    </td>
    <td width="50%" valign="top">
      <h3>{{FEATURE_4_TITLE}}</h3>
      <p>{{FEATURE_4_DESC}}</p>
    </td>
  </tr>
</table>

<!-- Optional: Remove this block if the project has no visual UI/TUI screenshot -->
<div align="center">
  <img src="./assets/preview.svg" alt="{{PROJECT_TITLE}} Preview" width="96%">
  <br />
  <sub>{{PREVIEW_CAPTION}}</sub>
</div>

---

## Quick Start

### Human Quick Start (30 Seconds)

```sh
{{INSTALL_CMD}}
{{INIT_CMD}}
{{RUN_CMD}}
```

{{QUICKSTART_NOTE}}

> [!TIP]
> {{QUICKSTART_TIP}}

### For AI Coding Agents & LLMs

> [!NOTE]
> **Agent Entrypoint:** Before modifying this repository, read `onpkg.json` (stack & package manager), `AGENTS.md` (coding conventions), and `docs/decisions/` (ADRs).

**One-Line Setup Prompt** *(paste into Claude Code, Antigravity, or Cursor)*:

```text
{{AGENT_SETUP_PROMPT}}
```

<!-- Optional: Keep this block for projects exposing an MCP server or CLI tool -->
**Connect as an MCP Server** *(optional)*:

```json
{
  "mcpServers": {
    "{{REPO_NAME}}": {
      "command": "{{CLI_BIN}}",
      "args": ["mcp"]
    }
  }
}
```

---

## Visual Benchmark Breakdown

<!-- Optional: Omit this section for non-performance-sensitive projects -->
{{BENCHMARK_CONTEXT}}

### {{BENCHMARK_1_TITLE}}

```text
{{PROJECT_TITLE}}        ████████████████████████████████████████  {{BENCH_1_VAL}}
Alternative A            ███████████                               {{BENCH_1_ALT_A}}
Alternative B            █████                                     {{BENCH_1_ALT_B}}
```

### {{BENCHMARK_2_TITLE}}

```text
{{PROJECT_TITLE}}        █                                         {{BENCH_2_VAL}}
Alternative B            ██████████████████                        {{BENCH_2_ALT_B}}
Alternative A            ████████████████████████████████████████  {{BENCH_2_ALT_A}}
```

---

## Why It's Fast: Execution Pipeline

```mermaid
flowchart LR
    A["Input / Request"] --> B["Core Processing"]
    B --> C["Optimization / Batching"]
    C --> D[("Persistence / Output")]
```

| Stage | Complexity | Strategy |
| :--- | :---: | :--- |
| Stage 1 | `O(n)` | {{STAGE_1_NOTES}} |
| Stage 2 | `O(1)` | {{STAGE_2_NOTES}} |
| Stage 3 | `O(log N)` | {{STAGE_3_NOTES}} |

---

## Configuration & Secrets Contract

> [!CAUTION]
> Never commit real API keys, tokens, or credentials to version control. Always inject secrets via environment variables or a secret manager.

| Environment Variable | Type | Default | Sensitive | Validation / Notes |
| :--- | :---: | :--- | :---: | :--- |
{{ENV_TABLE_ROWS}}

---

## Deep-Dive Accordion

<details>
<summary><strong>Commands &amp; Workflows</strong></summary>
<br />

| Command | Purpose |
| :--- | :--- |
{{COMMANDS_TABLE_ROWS}}

</details>

<details>
<summary><strong>All Installation Methods</strong></summary>
<br />

| Platform / Manager | Command |
| :--- | :--- |
| **Package Manager** | `{{INSTALL_CMD}}` |
| **From Source** | `git clone https://github.com/{{GITHUB_USER}}/{{REPO_NAME}}.git` |

</details>

<details>
<summary><strong>Configuration File Reference</strong></summary>
<br />

```toml
# Replace with your project's configuration schema
```

</details>

<details>
<summary><strong>Roadmap, Contributing &amp; FAQ</strong></summary>
<br />

- [x] Core functionality and initial release (`v{{VERSION}}`)
- [ ] Upcoming milestone 1
- [ ] Upcoming milestone 2

**Contributing:** Fork the repo, create a feature branch (`feat/your-change`), run tests, and open a pull request.

</details>

---

<div align="center">

{{STACK_BADGES}}

<br />

<sub>Built with Kurohi craftsmanship &middot; Distributed under the <strong>{{LICENSE_NAME}} License</strong> &middot; <a href="#readme-top">Back to top ↑</a></sub>

<br /><br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/footer-kurohi-sumie-waves-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/footer-kurohi-sumie-waves-light.png">
  <img alt="Kurohi Sumi-e Ink & Watercolor Waves Footer" src="./assets/footer-kurohi-sumie-waves-dark.png" width="100%">
</picture>

</div>

<!-- MARKDOWN LINKS & IMAGES -->
[release-shield]: https://img.shields.io/github/v/release/{{GITHUB_USER}}/{{REPO_NAME}}?style=for-the-badge&labelColor=0d090a&color=ff2414&include_prereleases
[release-url]: https://github.com/{{GITHUB_USER}}/{{REPO_NAME}}/releases
[ci-shield]: https://img.shields.io/github/actions/workflow/status/{{GITHUB_USER}}/{{REPO_NAME}}/ci.yml?style=for-the-badge&labelColor=0d090a&color=5ee6b0&label=CI
[ci-url]: https://github.com/{{GITHUB_USER}}/{{REPO_NAME}}/actions
[runtime-shield]: https://img.shields.io/badge/STACK-{{PRIMARY_STACK}}-ff8c42?style=for-the-badge&labelColor=0d090a
[quickstart-url]: #quick-start
[stars-shield]: https://img.shields.io/github/stars/{{GITHUB_USER}}/{{REPO_NAME}}?style=for-the-badge&labelColor=0d090a&color=ffd07b
[stars-url]: https://github.com/{{GITHUB_USER}}/{{REPO_NAME}}/stargazers
[license-shield]: https://img.shields.io/github/license/{{GITHUB_USER}}/{{REPO_NAME}}?style=for-the-badge&labelColor=0d090a&color=78dcff
[license-url]: ./LICENSE

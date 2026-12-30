<!-- Style 03: Visual Bento Grid Showcase (Modern SaaS / Product Launch Style) -->

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-bento-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-bento-light.svg">
  <img alt="Pulse — Local-first developer telemetry and task runner" src="../../assets/hero-bento-dark.svg" width="100%">
</picture>

<br />

<p>
  <a href="#-quick-start"><strong>Quick Start</strong></a> &nbsp;&bull;&nbsp;
  <a href="#-highlights"><strong>Highlights</strong></a> &nbsp;&bull;&nbsp;
  <a href="#-live-inspector"><strong>Live Inspector</strong></a> &nbsp;&bull;&nbsp;
  <a href="#-why-pulse"><strong>Comparison</strong></a> &nbsp;&bull;&nbsp;
  <a href="#cli-preview"><strong>CLI Preview</strong></a>
</p>

![Version](https://img.shields.io/badge/release-v2.4.0-0284C7?style=flat-square)
![Binary Size](https://img.shields.io/badge/binary-6.4_MB-0F172A?style=flat-square)
![P99 Ingest](https://img.shields.io/badge/p99_ingest-0.84ms-059669?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-4F46E5?style=flat-square)

</div>

---

## ✨ Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>⚡ Sub-Millisecond OTLP Collector</h3>
      <p>Captures gRPC and HTTP OpenTelemetry spans locally at <code>0.84ms</code> p99 with zero Docker containers, zero API keys, and zero network egress.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🔍 Waterfall &amp; SQL N+1 Detection</h3>
      <p>Pinpoints slow database queries, redundant cache calls, and serial waterfalls the instant you hit save—pointing straight to file and line number.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🚀 Parallel Task Orchestrator</h3>
      <p>Boots API servers, background workers, and frontend dev servers in one unified terminal while correlating every log line with its active trace ID.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🛡️ CI Latency Regression Gates</h3>
      <p>Turn local performance budgets into enforceable CI checks with <code>pulse bench --max-p95 15ms</code>—no flaky external load generators required.</p>
    </td>
  </tr>
</table>

---

## 🖥️ Live Inspector

<div align="center">
  <img src="../../assets/preview-dashboard.svg" alt="Pulse Live Trace Waterfall Dashboard" width="96%">
  <br />
  <sub>Real-time trace waterfall, latency KPIs, and SQLite WAL ring-buffer metrics running at <code>localhost:4318</code>.</sub>
</div>

---

## ⚡ Quick Start

<table>
  <tr>
    <th align="left">Step 1 · Install</th>
    <th align="left">Step 2 · Initialize</th>
    <th align="left">Step 3 · Run &amp; Inspect</th>
  </tr>
  <tr>
    <td valign="top">

```sh
brew install pulse-kit/tap/pulse
```
<sub>Also available via <code>cargo</code>, <code>bun</code>, and Docker.</sub>

  </td>
    <td valign="top">

```sh
pulse init
```
<sub>Generates a typed <code>pulse.toml</code> manifest.</sub>

  </td>
    <td valign="top">

```sh
pulse dev --trace --ui
```
<sub>Opens live inspector on <code>:4318</code>.</sub>

  </td>
  </tr>
</table>

<a id="cli-preview"></a>

<details>
  <summary><strong>📺 Peek at the CLI Terminal Experience</strong></summary>
  <br />
  <div align="center">
    <img src="../../assets/preview-terminal.svg" alt="Pulse Terminal Output" width="90%">
  </div>
</details>

---

## ⚖️ Why Pulse

| Capability | Cloud APM / Docker Stack | **Pulse** |
| :--- | :---: | :---: |
| **Cold start time** | 15–45 seconds | **142 ms** |
| **RAM footprint** | 1.2 GB+ (containers) | **18.4 MB** |
| **Works 100% offline** | ❌ | ✅ |
| **OTLP native (gRPC + HTTP)** | ✅ | ✅ |
| **Correlated task runner + logs** | ❌ | ✅ |
| **Zero per-seat pricing** | ❌ | ✅ (MIT) |

---

## 🧩 Ecosystem & SDKs

| Package | Runtime | Install |
| :--- | :--- | :--- |
| `@pulse-kit/sdk` | Node.js / Bun / Deno | `bun add @pulse-kit/sdk` |
| `pulse-tracing` | Rust (`tracing` layer) | `cargo add pulse-tracing` |
| `pulse-py` | Python (FastAPI / Django) | `uv add pulse-py` |
| `pulse-go` | Go (`net/http` / Gin) | `go get github.com/pulse-kit/pulse-go` |

---

<div align="center">

### Ready to inspect every millisecond locally?

**[Install Pulse](#-quick-start)** &nbsp;&middot;&nbsp; **[Read the Docs](#-highlights)** &nbsp;&middot;&nbsp; **[Contribute](../../README.md)**

<sub>Crafted with care &middot; Licensed under the MIT License</sub>

</div>

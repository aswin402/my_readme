<!-- Style 15: The Universal Hybrid Pro ("Golden Ratio" All-Rounder Master Template) -->
<!-- Synthesizes the strongest patterns across Styles 01–14 into one unified house standard
     that works cleanly for CLIs, Web Apps, APIs, Libraries, and Monorepos alike. -->
<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/banner-universal-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/banner-universal-light.svg">
  <img alt="Pulse — Local-first developer telemetry and task runner" src="../../assets/banner-universal-dark.svg" width="100%">
</picture>

<br />

[![Release][release-shield]][release-url]
[![CI][ci-shield]][ci-url]
[![Latency][latency-shield]][benchmarks-url]
[![Binary][binary-shield]][install-url]
[![License][license-shield]][license-url]

<p>
  <a href="#quick-start"><strong>Quick Start</strong></a> &nbsp;&middot;&nbsp;
  <a href="#features"><strong>Features</strong></a> &nbsp;&middot;&nbsp;
  <a href="#architecture"><strong>Architecture</strong></a> &nbsp;&middot;&nbsp;
  <a href="#commands"><strong>Commands</strong></a> &nbsp;&middot;&nbsp;
  <a href="#deep-dive-reference"><strong>Reference</strong></a> &nbsp;&middot;&nbsp;
  <a href="#roadmap"><strong>Roadmap</strong></a>
</p>

</div>

---

## Overview

**Pulse** is a single-binary local OpenTelemetry collector, task runner, and live trace inspector. It starts in `142ms`, runs completely offline on an embedded SQLite WAL database, and catches slow endpoints and SQL N+1 queries before your code ever reaches staging.

<div align="center">
  <img src="../../assets/preview-dashboard.svg" alt="Pulse Live Trace Waterfall Preview" width="96%">
</div>

---

## Features

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>⚡ Sub-Millisecond OTLP Collector</strong><br />
      Ingests gRPC (<code>:4317</code>) and HTTP (<code>:4318</code>) spans at <code>0.84ms</code> p99 with an <code>18.4 MB</code> steady-state memory footprint.
    </td>
    <td width="50%" valign="top">
      <strong>🔍 Automatic N+1 &amp; Slow-Query Alerts</strong><br />
      Highlights duplicate SQL queries and latency spikes directly in your terminal with exact source file and line numbers.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>🚀 Unified Workspace Task Runner</strong><br />
      Runs APIs, background workers, and frontend servers side by side while linking every log line to its active trace ID.
    </td>
    <td width="50%" valign="top">
      <strong>🛡️ Enforceable CI Latency Budgets</strong><br />
      Commit performance thresholds in <code>pulse.toml</code> and gate pull requests automatically with <code>pulse bench --ci</code>.
    </td>
  </tr>
</table>

---

## Quick Start

### 1. Install

```sh
brew install pulse-kit/tap/pulse
# or: cargo install pulse-cli --locked
# or: bun add -g @pulse-kit/cli
```

### 2. Initialize & Run

```sh
pulse init
pulse dev --trace --ui
```

### 3. Instrument Your App (Optional — Any OTLP SDK Works)

```ts
import { pulseMiddleware } from "@pulse-kit/sdk";

app.use(pulseMiddleware({ service: "checkout-api", slowQueryMs: 25 }));
```

Open **`http://localhost:4318`** to explore live waterfalls, or press <kbd>o</kbd> inside `pulse dev`.

> [!TIP]
> Already instrumented with OpenTelemetry? Simply set `OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4317`—zero code changes required.

---

## Commands

| Command | Description |
| :--- | :--- |
| `pulse init` | Detect workspace stacks and generate a typed `pulse.toml` |
| `pulse dev --trace --ui` | Start workspace tasks, OTLP collector, and live web UI |
| `pulse trace top --sort p95` | Rank slowest routes and SQL queries in your terminal |
| `pulse trace diff <a> <b>` | Compare p95 latency deltas between two Git commits or tags |
| `pulse bench --max-p95 15ms --ci` | Assert latency & error budgets in CI (exit `3` on regression) |
| `pulse doctor` | Diagnose ports, SQLite WAL health, and SDK connectivity |

---

## Architecture

```mermaid
flowchart LR
    App["Instrumented Apps\n(TS · Rust · Python · Go)"] -->|OTLP gRPC/HTTP| Ingest["OTLP Ingestor\n(< 1ms ack)"]
    Ingest --> Ring["16k Ring Buffer\n(Lock-Free)"]
    Ring -->|50ms Batch| DB[("SQLite WAL\n.pulse/traces.db")]
    Ring -->|Live SSE| UI["Embedded Web UI\n(:4318)"]
    Ring -->|Budget Rules| CLI["Terminal Alerts\n& CI Gate"]
```

---

## Deep-Dive Reference

<details>
<summary><strong>⚙️ Configuration (<code>pulse.toml</code>)</strong></summary>
<br />

```toml
[collector]
grpc = "127.0.0.1:4317"
http = "127.0.0.1:4318"
storage = ".pulse/traces.db"
retention = "7d"

[budgets]
http_p95_ms = 20
sql_query_ms = 25

[tasks.api]
cmd = "bun run dev"
watch = ["src/**"]
```

</details>

<details>
<summary><strong>💻 Terminal Preview &amp; Hotkeys</strong></summary>
<br />
<div align="center">
  <img src="../../assets/preview-terminal.svg" alt="Pulse Terminal Output" width="90%">
</div>

| Key | Action |
| :--- | :--- |
| <kbd>o</kbd> | Open web inspector |
| <kbd>f</kbd> | Filter by service or status |
| <kbd>c</kbd> | Clear ring buffer |
| <kbd>r</kbd> | Restart managed tasks |
| <kbd>q</kbd> | Flush WAL and exit |

</details>

<details>
<summary><strong>🧩 Official SDKs &amp; Runtimes</strong></summary>
<br />

| Runtime | Package | Install |
| :--- | :--- | :--- |
| Node / Bun / Deno | `@pulse-kit/sdk` | `bun add @pulse-kit/sdk` |
| Rust (`tracing`) | `pulse-tracing` | `cargo add pulse-tracing` |
| Python (FastAPI / Django) | `pulse-py` | `uv add pulse-py` |
| Go (`net/http` / Gin) | `pulse-go` | `go get github.com/pulse-kit/pulse-go` |

</details>

<details>
<summary><strong>❓ FAQ &amp; Troubleshooting</strong></summary>
<br />

- **Port conflict on `4317`/`4318`?** Override via `--grpc-addr` / `--http-addr` or in `pulse.toml`.
- **Should `.pulse/` be committed?** No—add `.pulse/` to `.gitignore` and use `pulse export` to share traces.
- **Does Pulse send telemetry externally?** Never. 100% local-first with zero outbound requests.

</details>

---

## Roadmap

- [x] Embedded OTLP gRPC & HTTP collector with SQLite WAL
- [x] Live span waterfall, flamegraph, and N+1 SQL detector
- [x] CI latency regression gate (`pulse bench`)
- [ ] VS Code & Neovim inline span latency lenses
- [ ] Linux eBPF zero-instrumentation auto-capture

---

## Contributing & License

Contributions are welcome! Fork the repo, create a branch (`feat/your-feature`), run `cargo test --workspace && bun test`, and open a pull request.

Distributed under the **MIT License**. See `LICENSE` for details.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- REFERENCE LINKS (Swap with live GitHub Shields.io URLs when adopting) -->
[release-shield]: https://img.shields.io/badge/release-v2.4.0-0284C7?style=flat-square
[release-url]: #quick-start
[ci-shield]: https://img.shields.io/badge/CI-passing-10B981?style=flat-square
[ci-url]: #commands
[latency-shield]: https://img.shields.io/badge/p99_ingest-0.84ms-6366F1?style=flat-square
[benchmarks-url]: #architecture
[binary-shield]: https://img.shields.io/badge/binary-6.4_MB-0F172A?style=flat-square
[install-url]: #quick-start
[license-shield]: https://img.shields.io/badge/license-MIT-475569?style=flat-square
[license-url]: #contributing--license

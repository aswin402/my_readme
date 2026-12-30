<!-- Style 21: Kurohi Universal Signature (Your One-Style-Fits-All House Template for Every Repo) -->
<!-- Drop this exact blueprint into CLIs, Web Apps, APIs, Libraries, Themes, or Monorepos. -->
<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-kurohi-pulse-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-kurohi-pulse-light.jpg">
  <img alt="Pulse — Kurohi Universal Signature Banner" src="../../assets/hero-kurohi-pulse-dark.jpg" width="100%">
</picture>

<br /><br />

[![Release][release-shield]][release-url]
[![CI][ci-shield]][ci-url]
[![P99 Speed][speed-shield]][bench-url]
[![Binary][size-shield]][quickstart-url]
[![License][license-shield]][license-url]

<p>
  <a href="#overview"><strong>Overview</strong></a> &nbsp;&middot;&nbsp;
  <a href="#quick-start"><strong>Quick Start</strong></a> &nbsp;&middot;&nbsp;
  <a href="#visual-benchmark-breakdown"><strong>Benchmarks</strong></a> &nbsp;&middot;&nbsp;
  <a href="#why-its-fast-execution-pipeline"><strong>Pipeline</strong></a> &nbsp;&middot;&nbsp;
  <a href="#configuration--secrets-contract"><strong>Config &amp; Secrets</strong></a> &nbsp;&middot;&nbsp;
  <a href="#reference"><strong>Reference</strong></a>
</p>

</div>

<!-- OPTIONAL COLLAPSIBLE TOC (othneildrew signature) -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#overview">Overview &amp; Highlights</a></li>
    <li><a href="#quick-start">Quick Start</a></li>
    <li><a href="#visual-benchmark-breakdown">Visual Benchmark Breakdown</a></li>
    <li><a href="#why-its-fast-execution-pipeline">Why It's Fast: Execution Pipeline</a></li>
    <li><a href="#configuration--secrets-contract">Configuration &amp; Secrets Contract</a></li>
    <li><a href="#reference">Interactive Reference Accordion</a></li>
    <li><a href="#roadmap--contributing">Roadmap &amp; Contributing</a></li>
  </ol>
</details>

---

## Overview

### Observability belongs in your feedback loop, not just your incident war room.

> *You shouldn't have to deploy to staging—or boot four Docker containers—just to find out an endpoint runs forty-seven SQL queries.*

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>🔥 Sub-Millisecond OTLP Collector</strong><br />
      Captures gRPC (<code>:4317</code>) and HTTP (<code>:4318</code>) spans at <code>0.84ms</code> p99 inside an <code>18.4 MB</code> memory ceiling.
    </td>
    <td width="50%" valign="top">
      <strong>🔍 Live Waterfall &amp; SQL N+1 Alerts</strong><br />
      Highlights duplicate SQL queries and slow spans in real time with exact source file and line numbers.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>⚡ Unified Workspace Task Runner</strong><br />
      Supervises APIs, workers, and frontend servers side by side while linking every log line to its trace ID.
    </td>
    <td width="50%" valign="top">
      <strong>🛡️ Enforceable CI Latency Budgets</strong><br />
      Commit performance limits in <code>pulse.toml</code> and block regressions automatically via <code>pulse bench --ci</code>.
    </td>
  </tr>
</table>

<div align="center">
  <img src="../../assets/preview-dashboard-kurohi.svg" alt="Pulse Live Waterfall Preview" width="96%">
</div>

---

## Quick Start

<table>
  <tr>
    <th align="left">1 · Install</th>
    <th align="left">2 · Initialize</th>
    <th align="left">3 · Launch</th>
  </tr>
  <tr>
    <td valign="top">

```sh
brew install pulse-kit/tap/pulse
```
<sub>Or <code>cargo install pulse-cli --locked</code></sub>

  </td>
    <td valign="top">

```sh
pulse init
```
<sub>Scaffolds typed <code>pulse.toml</code></sub>

  </td>
    <td valign="top">

```sh
pulse dev --trace --ui
```
<sub>Opens live UI on <code>:4318</code></sub>

  </td>
  </tr>
</table>

> [!TIP]
> Works with any existing OpenTelemetry SDK—just set `OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4317` and start tracing immediately.

---

## Visual Benchmark Breakdown

### Sustained Ingestion Throughput (spans / sec — higher is better)

```text
Pulse v2.4 (Rust)     ████████████████████████████████████████  148,200 /s
OTel + Jaeger (Go)    ███████████                                41,500 /s
Zipkin (JVM)          █████                                      19,800 /s
```

### Steady-State Memory Footprint (MB RSS — lower is better)

```text
Pulse v2.4 (Rust)     █                                            18.4 MB
Zipkin (JVM)          ██████████████████                          540.0 MB
OTel + Jaeger (Go)    ████████████████████████████████████████  1,180.0 MB
```

---

## Why It's Fast: Execution Pipeline

```mermaid
flowchart LR
    A["OTLP Wire Bytes\n(Zero-Copy Prost Decode)"] --> B["Bounded Ring Queue\n(16k Slots · Lock-Free)"]
    B --> C["Micro-Batch Coalescer\n(512 Spans / 50ms)"]
    C --> D["Zstd Attribute Dictionary\n(4.8x Compression)"]
    D --> E[("SQLite WAL\nPrepared Batch TX")]
```

| Stage | Complexity | Allocation Strategy |
| :--- | :---: | :--- |
| Protobuf decode | `O(n)` bytes | Arena-backed reusable scratch buffer per worker |
| Ring buffer enqueue | `O(1)` lock-free | Pre-allocated power-of-two array (`crossbeam`) |
| N+1 SQL detector | `O(1)` amortized | Normalized query hash map per active trace ID |
| SQLite WAL flush | `O(b)` per batch | Single `BEGIN IMMEDIATE` transaction per 512 spans |
| Time-window query | `O(log N + k)` | Composite B-tree index on `(start_time_ns, service)` |

---

## Configuration & Secrets Contract

> [!CAUTION]
> Never expose port `4318` on `0.0.0.0` in untrusted networks without placing an authenticating reverse proxy in front of it. Pulse binds strictly to `127.0.0.1` by default.

| Environment Variable | Type | Default | Sensitive | Validation / Notes |
| :--- | :---: | :--- | :---: | :--- |
| `PULSE_GRPC_ADDR` | `SocketAddr` | `127.0.0.1:4317` | No | Rejects non-loopback unless `PULSE_ALLOW_REMOTE=1` |
| `PULSE_HTTP_ADDR` | `SocketAddr` | `127.0.0.1:4318` | No | Serves OTLP/HTTP, UI, and `/healthz` |
| `PULSE_DB_PATH` | `PathBuf` | `.pulse/traces.db` | No | Requires writable directory or `:memory:` |
| `PULSE_RETENTION` | `Duration` | `7d` | No | Range `1h` – `90d`; pruned every 15 minutes |
| `PULSE_REDACT_HEADERS` | `CSV` | `authorization,cookie` | **Yes** | Scrubbed before ring-buffer insertion |
| `PULSE_LOG_FORMAT` | `Enum` | `pretty` | No | `pretty` or `json` (structured ECS-compatible) |

---

## Reference

<details>
<summary><strong>💻 Terminal Preview &amp; CLI Cheatsheet</strong></summary>
<br />

<div align="center">
  <img src="../../assets/preview-terminal-kurohi.svg" alt="Pulse Kurohi OLED Terminal" width="90%">
</div>

| Command | Purpose |
| :--- | :--- |
| `pulse dev --trace --ui` | Start workspace tasks, OTLP collector, and live web UI |
| `pulse trace top --sort p95` | Rank slowest routes and SQL queries in terminal |
| `pulse trace diff <a> <b>` | Compare p95 latency deltas across Git commits |
| `pulse bench --max-p95 15ms --ci` | Assert latency budgets in CI (exit `3` on regression) |
| `pulse doctor` | Check ports, SQLite WAL health, and SDK connectivity |

</details>

<details>
<summary><strong>⚙️ <code>pulse.toml</code> Manifest Schema</strong></summary>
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
<summary><strong>🧩 Official SDKs &amp; Built With</strong></summary>
<br />

| Runtime | Package | Install |
| :--- | :--- | :--- |
| Node / Bun / Deno | `@pulse-kit/sdk` | `bun add @pulse-kit/sdk` |
| Rust (`tracing`) | `pulse-tracing` | `cargo add pulse-tracing` |
| Python (FastAPI / Django) | `pulse-py` | `uv add pulse-py` |
| Go (`net/http` / Gin) | `pulse-go` | `go get github.com/pulse-kit/pulse-go` |

</details>

<details>
<summary><strong>❓ Troubleshooting &amp; FAQ</strong></summary>
<br />

- **Port `4317`/`4318` already in use?** Override via `--grpc-addr` / `--http-addr` or update `pulse.toml`.
- **Commit `.pulse/traces.db`?** No—keep `.pulse/` in `.gitignore` and use `pulse export` to share traces.
- **Any external telemetry?** Never. 100% local-first with zero outbound network requests.

</details>

---

## Roadmap & Contributing

- [x] Embedded OTLP gRPC &amp; HTTP collector with SQLite WAL
- [x] Live span waterfall, flamegraph, and automatic N+1 SQL detector
- [x] CI latency regression gate (`pulse bench --ci`)
- [ ] Zed &amp; VS Code inline span latency lenses
- [ ] Native Linux eBPF zero-instrumentation mode

Contributions are welcome—fork the repo, create a branch (`feat/your-change`), run `cargo test --workspace && bun test`, and open a pull request. Distributed under the **MIT License**.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<div align="center">
  <img src="../../assets/footer-kurohi-washi-band.svg" alt="Kurohi Spectrum Ribbon Wave Footer" width="100%">
</div>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- Swap static preview shields with live GitHub URLs when adopting:
     https://img.shields.io/github/v/release/<USER>/<REPO>?style=for-the-badge&labelColor=0d090a&color=ff2414 -->
[release-shield]: https://img.shields.io/badge/RELEASE-v2.4.0-ff2414?style=for-the-badge&labelColor=0d090a
[release-url]: #quick-start
[ci-shield]: https://img.shields.io/badge/CI-PASSING-5ee6b0?style=for-the-badge&labelColor=0d090a&logo=githubactions&logoColor=5ee6b0
[ci-url]: #reference
[speed-shield]: https://img.shields.io/badge/P99_INGEST-0.84ms-ff8c42?style=for-the-badge&labelColor=0d090a
[bench-url]: #visual-benchmark-breakdown
[size-shield]: https://img.shields.io/badge/BINARY-6.4_MB-ffd07b?style=for-the-badge&labelColor=0d090a
[quickstart-url]: #quick-start
[license-shield]: https://img.shields.io/badge/LICENSE-MIT-78dcff?style=for-the-badge&labelColor=0d090a
[license-url]: #roadmap--contributing

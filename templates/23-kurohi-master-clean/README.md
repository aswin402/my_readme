<!-- Style 23: Kurohi Master Clean (Flagship Master Fusion — Clean Header without Nav Row + Seal-Free Sumi-e Waves PNG Footer) -->
<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-kurohi-pulse-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-kurohi-pulse-light.jpg">
  <img alt="Pulse — Japanese Neo-Traditional Kurohi Hero Banner" src="../../assets/hero-kurohi-pulse-dark.jpg" width="100%">
</picture>

<br /><br />

[![Release][release-shield]][release-url]
[![P99 Speed][p99-shield]][benchmarks-url]
[![Core][rust-shield]][pipeline-url]
[![Storage][sqlite-shield]][pipeline-url]
[![License][license-shield]][license-url]

</div>

---

### Observability belongs in your feedback loop, not just your incident war room.

> *You shouldn't have to deploy to staging—or boot four Docker containers—just to find out an endpoint runs forty-seven SQL queries.*

**Pulse** is a single-binary (`6.4 MB`) local OpenTelemetry collector, task orchestrator, and live trace inspector forged in Rust. It boots in `142ms`, persists locally to SQLite WAL, and catches slow endpoints and SQL N+1 regressions before you even open a pull request.

---

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Sub-Millisecond OTLP Collector</h3>
      <p>Captures gRPC (<code>:4317</code>) and HTTP (<code>:4318</code>) spans at <code>0.84ms</code> p99 with zero Docker containers, zero API keys, and zero cloud egress.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Waterfall &amp; SQL N+1 Detection</h3>
      <p>Pinpoints slow database queries, redundant cache calls, and serial waterfalls the instant you hit save—pointing straight to file and line number.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Parallel Task Orchestrator</h3>
      <p>Boots API servers, queue workers, and frontend dev servers side by side while correlating every terminal log line with its active trace ID.</p>
    </td>
    <td width="50%" valign="top">
      <h3>CI Latency Regression Gates</h3>
      <p>Turn local latency budgets in <code>pulse.toml</code> into automated CI gates with <code>pulse bench --max-p95 15ms --ci</code>.</p>
    </td>
  </tr>
</table>

<div align="center">
  <img src="../../assets/preview-dashboard-kurohi.svg" alt="Pulse Live Trace Dashboard — Kurohi Edition" width="96%">
  <br />
  <sub>Live trace waterfall, p99 KPIs, and SQLite WAL ring-buffer metrics running locally at <code>localhost:4318</code>.</sub>
</div>

---

## Quick Start

### Human Quick Start (30 Seconds)

```sh
brew install pulse-kit/tap/pulse
pulse init
pulse dev --trace --ui
```

Open `http://localhost:4318` to inspect live request waterfalls, SQL N+1 warnings, and correlated task logs.

> [!TIP]
> Already instrumented with OpenTelemetry? Point `OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4317` at `pulse dev`—zero vendor lock-in and zero code changes.

### For AI Coding Agents & LLMs

> [!NOTE]
> **Agent Entrypoint:** Before modifying this repository, read `onpkg.json` (stack & package manager), `AGENTS.md` (coding conventions), and `docs/decisions/` (ADRs). Full plain-text documentation for LLM ingestion lives at `llms.txt`.

**One-Line Setup Prompt** *(paste into Claude Code, Antigravity, or Cursor)*:

```text
Install Pulse (`brew install pulse-kit/tap/pulse` or `cargo install pulse-cli`), run `pulse init`, wire `@pulse-kit/sdk` into the HTTP server entrypoint with `slowQueryMs: 25`, and verify traces arrive by running `pulse doctor` and `pulse bench --ci`.
```

**Connect as an MCP Server** *(optional — expose live traces, slow SQL queries, and benchmark diffs directly to your agent)*:

```json
{
  "mcpServers": {
    "pulse": {
      "command": "pulse",
      "args": ["mcp", "--db", ".pulse/traces.db"]
    }
  }
}
```

---

## Visual Benchmark Breakdown

Measured on Apple M3 Pro & Ryzen 9 7950X ingesting realistic 8-span checkout traces over `OTLP/gRPC` with WAL disk durability enabled.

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
| `PULSE_REDACT_HEADERS` | `CSV` | `authorization,cookie` | **Yes** | Scrubbed prior to ring-buffer insertion |
| `PULSE_LOG_FORMAT` | `Enum` | `pretty` | No | `pretty` or `json` (structured ECS-compatible) |

---

## Deep-Dive Accordion

<details>
<summary><strong>💻 Terminal Preview &amp; Interactive Hotkeys</strong></summary>
<br />

<div align="center">
  <img src="../../assets/preview-terminal-kurohi.svg" alt="Pulse Terminal Preview — Kurohi OLED" width="90%">
</div>

| Key | Action |
| :--- | :--- |
| <kbd>o</kbd> | Open web waterfall inspector (`http://localhost:4318`) |
| <kbd>f</kbd> | Filter live stream by service or status code |
| <kbd>c</kbd> | Flush active in-memory ring buffer view |
| <kbd>r</kbd> | Restart all supervised workspace tasks |
| <kbd>q</kbd> | Checkpoint SQLite WAL and exit cleanly |

</details>

<details>
<summary><strong>📦 All Installation Methods &amp; Official SDKs</strong></summary>
<br />

| Manager / Runtime | Command |
| :--- | :--- |
| **Homebrew** | `brew install pulse-kit/tap/pulse` |
| **Cargo (Rust)** | `cargo install pulse-cli --locked` |
| **Bun / npm** | `bun add -g @pulse-kit/cli` |
| **TypeScript SDK** | `bun add @pulse-kit/sdk` |
| **Rust `tracing` Layer** | `cargo add pulse-tracing` |
| **Python / Go SDK** | `uv add pulse-py` / `go get github.com/pulse-kit/pulse-go` |

</details>

<details>
<summary><strong>⚙️ Full <code>pulse.toml</code> Example &amp; CLI Commands</strong></summary>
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

| Command | Purpose |
| :--- | :--- |
| `pulse dev --trace --ui` | Start workspace tasks, collector, and live web UI |
| `pulse trace top --sort p95` | Rank slowest routes and SQL queries in terminal |
| `pulse trace diff <a> <b>` | Diff p95 latency across two Git commits or tags |
| `pulse bench --max-p95 15ms --ci` | Gate pull requests on latency regressions |
| `pulse doctor` | Verify ports, SQLite WAL health, and SDK wiring |

</details>

<details>
<summary><strong>🗺️ Roadmap, Contributing &amp; FAQ</strong></summary>
<br />

- [x] Embedded OTLP gRPC &amp; HTTP collector with SQLite WAL
- [x] Live span waterfall, flamegraph, and automatic N+1 SQL detector
- [x] CI latency regression gate (`pulse bench --ci`)
- [ ] VS Code &amp; Zed inline span latency diagnostics
- [ ] Native Linux eBPF zero-instrumentation mode

**Contributing:** Fork the repo, branch (`feat/your-change`), verify with `cargo test --workspace && bun test`, and open a PR.

</details>

---

<div align="center">

[![Rust][stack-rust]][rust-url]
[![TypeScript][stack-ts]][ts-url]
[![SQLite][stack-sqlite]][sqlite-url]
[![OpenTelemetry][stack-otel]][otel-url]

<br />

<sub>Built with Kurohi craftsmanship &middot; Distributed under the <strong>MIT License</strong> &middot; <a href="#readme-top">Back to top ↑</a></sub>

<br /><br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/footer-kurohi-sumie-waves-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/footer-kurohi-sumie-waves-light.png">
  <img alt="Kurohi Sumi-e Ink & Watercolor Waves Footer" src="../../assets/footer-kurohi-sumie-waves-dark.png" width="100%">
</picture>

</div>

<!-- MARKDOWN LINKS & IMAGES -->
[release-shield]: https://img.shields.io/badge/RELEASE-v2.4.0-ff2414?style=for-the-badge&labelColor=0d090a
[release-url]: #quick-start
[p99-shield]: https://img.shields.io/badge/P99_INGEST-0.84ms-ff8c42?style=for-the-badge&labelColor=0d090a
[benchmarks-url]: #visual-benchmark-breakdown
[rust-shield]: https://img.shields.io/badge/CORE-RUST-ffd07b?style=for-the-badge&labelColor=0d090a&logo=rust&logoColor=ffd07b
[pipeline-url]: #why-its-fast-execution-pipeline
[sqlite-shield]: https://img.shields.io/badge/STORAGE-SQLITE_WAL-5ee6b0?style=for-the-badge&labelColor=0d090a&logo=sqlite&logoColor=5ee6b0
[license-shield]: https://img.shields.io/badge/LICENSE-MIT-78dcff?style=for-the-badge&labelColor=0d090a
[license-url]: #deep-dive-accordion

[stack-rust]: https://img.shields.io/badge/Rust-0d090a?style=for-the-badge&logo=rust&logoColor=ff8c42
[rust-url]: https://www.rust-lang.org/
[stack-ts]: https://img.shields.io/badge/TypeScript-0d090a?style=for-the-badge&logo=typescript&logoColor=78dcff
[ts-url]: https://www.typescriptlang.org/
[stack-sqlite]: https://img.shields.io/badge/SQLite_WAL-0d090a?style=for-the-badge&logo=sqlite&logoColor=5ee6b0
[sqlite-url]: https://sqlite.org/
[stack-otel]: https://img.shields.io/badge/OpenTelemetry-0d090a?style=for-the-badge&logo=opentelemetry&logoColor=c482ff
[otel-url]: https://opentelemetry.io/

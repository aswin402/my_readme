<!-- Style 18: Kurohi Bento + Accordion Pro (Ultra-Clean Above-the-Fold Showcase + Expandable Deep Dives + Seigaiha Footer) -->
<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-kurohi-pulse-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-kurohi-pulse-light.jpg">
  <img alt="Pulse — Kurohi Bento Hero Banner" src="../../assets/hero-kurohi-pulse-dark.jpg" width="100%">
</picture>

<br /><br />

[![Version][v-shield]][qs-url]
[![Throughput][tps-shield]][bench-url]
[![Memory][mem-shield]][bench-url]
[![Zero Egress][sec-shield]][sec-url]
[![License][lic-shield]][top-url]

</div>

---

### Observability belongs in your feedback loop, not just your incident war room.

> *You shouldn't have to deploy to staging—or boot four Docker containers—just to find out an endpoint runs forty-seven SQL queries.*

---

## ✨ Why Developers Switch to Pulse

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🔥 0.84ms Local OTLP Collector</h3>
      <p>Captures gRPC and HTTP OpenTelemetry spans at <code>148,200 spans/s</code> inside one <code>6.4 MB</code> static Rust binary.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🌊 Live Waterfall &amp; SQL N+1 Alerts</h3>
      <p>Inspect every HTTP route, cache call, and duplicate SQL query live at <code>localhost:4318</code> with source file links.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🚀 Unified Workspace Task Runner</h3>
      <p>Supervise APIs, workers, and frontend dev servers together—with every log line linked straight to its trace ID.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🛡️ Enforceable CI Latency Gates</h3>
      <p>Check performance budgets into Git and fail regressions automatically via <code>pulse bench --max-p95 15ms --ci</code>.</p>
    </td>
  </tr>
</table>

## ⚡ 30-Second Quick Start

<table>
  <tr>
    <th align="left">1 · Install</th>
    <th align="left">2 · Configure</th>
    <th align="left">3 · Launch</th>
  </tr>
  <tr>
    <td valign="top">

```sh
brew install pulse-kit/tap/pulse
```

  </td>
    <td valign="top">

```sh
pulse init
```

  </td>
    <td valign="top">

```sh
pulse dev --trace --ui
```

  </td>
  </tr>
</table>

> Everything below stays cleanly folded—expand only the technical deep dives you need.

---

<a id="benchmarks-accordion"></a>
<details open>
<summary><strong>📊 1. Visual Benchmark Breakdown &amp; Why It's Fast: Execution Pipeline</strong></summary>
<br />

#### Sustained Ingestion Throughput (spans / sec — higher is better)

```text
Pulse v2.4 (Rust)     ████████████████████████████████████████  148,200 /s
OTel + Jaeger (Go)    ███████████                                41,500 /s
Zipkin (JVM)          █████                                      19,800 /s
```

#### Steady-State Memory Footprint (MB RSS — lower is better)

```text
Pulse v2.4 (Rust)     █                                            18.4 MB
Zipkin (JVM)          ██████████████████                          540.0 MB
OTel + Jaeger (Go)    ████████████████████████████████████████  1,180.0 MB
```

#### Why It's Fast: Execution Pipeline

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

</details>

<a id="secrets-accordion"></a>
<details>
<summary><strong>🔐 2. Configuration &amp; Secrets Contract</strong></summary>
<br />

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

</details>

<details>
<summary><strong>🖥️ 3. Live Dashboard &amp; Terminal Previews</strong></summary>
<br />

<img src="../../assets/preview-dashboard-kurohi.svg" alt="Pulse Dashboard Kurohi Preview" width="100%">
<br /><br />
<img src="../../assets/preview-terminal-kurohi.svg" alt="Pulse Terminal Kurohi Preview" width="100%">

</details>

<details>
<summary><strong>⚖️ 4. Pulse vs Cloud APM / Docker Stacks</strong></summary>
<br />

| Capability | Cloud APM / Docker Stack | **Pulse** |
| :--- | :---: | :---: |
| **Cold start** | 15–45 seconds | **142 ms** |
| **RAM usage** | 1.2 GB+ | **18.4 MB** |
| **Works 100% offline** | ❌ | ✅ |
| **Native OTLP (gRPC + HTTP)** | ✅ | ✅ |
| **Correlated task runner** | ❌ | ✅ |

</details>

<details>
<summary><strong>🧩 5. Official SDKs, CLI Commands &amp; Roadmap</strong></summary>
<br />

| Runtime | Package | Install |
| :--- | :--- | :--- |
| Node / Bun / Deno | `@pulse-kit/sdk` | `bun add @pulse-kit/sdk` |
| Rust (`tracing`) | `pulse-tracing` | `cargo add pulse-tracing` |
| Python | `pulse-py` | `uv add pulse-py` |
| Go | `pulse-go` | `go get github.com/pulse-kit/pulse-go` |

- [x] Embedded OTLP collector + SQLite WAL + N+1 detector
- [x] CI latency budget gate (`pulse bench --ci`)
- [ ] Zed &amp; VS Code inline span latency lenses
- [ ] Linux eBPF zero-instrumentation mode

</details>

---

<div align="center">

<sub>MIT License &middot; Powered by the <strong>Kurohi</strong> Palette &middot; <a href="#readme-top">Back to top ↑</a></sub>

<br /><br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/footer-kurohi-waves-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/footer-kurohi-waves-light.png">
  <img alt="Kurohi Japanese Neo-Traditional Ukiyo-e Waves Footer" src="../../assets/footer-kurohi-waves-dark.png" width="100%">
</picture>

</div>

<!-- REFERENCE LINKS -->
[v-shield]: https://img.shields.io/badge/RELEASE-v2.4.0-ff2414?style=for-the-badge&labelColor=0d090a
[qs-url]: #-30-second-quick-start
[tps-shield]: https://img.shields.io/badge/THROUGHPUT-148K%2FS-ff8c42?style=for-the-badge&labelColor=0d090a
[mem-shield]: https://img.shields.io/badge/RSS_MEMORY-18.4_MB-ffd07b?style=for-the-badge&labelColor=0d090a
[bench-url]: #benchmarks-accordion
[sec-shield]: https://img.shields.io/badge/EGRESS-ZERO_CLOUD-5ee6b0?style=for-the-badge&labelColor=0d090a
[sec-url]: #secrets-accordion
[lic-shield]: https://img.shields.io/badge/LICENSE-MIT-c482ff?style=for-the-badge&labelColor=0d090a
[top-url]: #readme-top

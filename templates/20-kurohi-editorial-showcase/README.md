<!-- Style 20: Kurohi Washi & Obsidian Editorial Showcase (Story + Art + Bento + Pipeline + Blood-Moon Horizon Footer) -->
<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/hero-kurohi-pulse-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/hero-kurohi-pulse-light.jpg">
  <img alt="Pulse — Kurohi Editorial Showcase" src="../../assets/hero-kurohi-pulse-dark.jpg" width="100%">
</picture>

<br /><br />

[![Release][rel-badge]][tour-url]
[![Rust + TS][stack-badge]][pipe-url]
[![Contrast & Craft][craft-badge]][story-url]
[![License][lic-badge]][colophon-url]

</div>

---

<a id="why-pulse-exists"></a>
### Observability belongs in your feedback loop, not just your incident war room.

> *You shouldn't have to deploy to staging—or boot four Docker containers—just to find out an endpoint runs forty-seven SQL queries.*

Most teams treat tracing as something that happens after code ships. You wire up an exporter, wait for traffic in staging, click through a hosted dashboard, and discover an N+1 query two days after you wrote the feature—long after your mental model of the code has gone cold.

**Pulse** pulls distributed tracing, SQL inspection, and task orchestration back onto `localhost`. One `6.4 MB` binary, `142ms` cold start, SQLite WAL persistence, and zero vendor lock-in.

---

## Core Craft

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Local-First Feedback</strong><br />
      Starts in <code>142ms</code> and works on an airplane—making instrumentation part of daily engineering instead of incident response.
    </td>
    <td width="50%" valign="top">
      <strong>Open Standards, Zero Lock-In</strong><br />
      Speaks native <code>OTLP/gRPC</code> and <code>OTLP/HTTP</code>. Point your existing OpenTelemetry SDK at <code>:4317</code> and keep zero proprietary code.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Budgets Committed to Git</strong><br />
      Performance erodes two milliseconds at a time. Enforce <code>pulse.toml</code> latency limits alongside unit tests on every pull request.
    </td>
    <td width="50%" valign="top">
      <strong>Deterministic Memory Bounds</strong><br />
      A lock-free 16k ring buffer caps steady-state RAM at <code>18.4 MB</code>—even if a local infinite loop floods 50,000 spans per second.
    </td>
  </tr>
</table>

<p align="center">
  <img src="../../assets/preview-dashboard-kurohi.svg" alt="Pulse Live Waterfall Inspector" width="96%">
</p>

---

## The Sixty-Second Tour

```sh
brew install pulse-kit/tap/pulse
pulse init
pulse dev --trace --ui
```

Open `http://localhost:4318`, trigger a request, and watch every span, SQL statement, and latency budget light up live.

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

## Expandable Technical Specs

<details open>
<summary><strong>📊 Visual Benchmark Breakdown</strong></summary>
<br />

**Sustained Ingestion Throughput (spans / sec — higher is better)**
```text
Pulse v2.4 (Rust)     ████████████████████████████████████████  148,200 /s
OTel + Jaeger (Go)    ███████████                                41,500 /s
Zipkin (JVM)          █████                                      19,800 /s
```

**Steady-State Memory Footprint (MB RSS — lower is better)**
```text
Pulse v2.4 (Rust)     █                                            18.4 MB
Zipkin (JVM)          ██████████████████                          540.0 MB
OTel + Jaeger (Go)    ████████████████████████████████████████  1,180.0 MB
```

</details>

<details>
<summary><strong>🔐 Configuration &amp; Secrets Contract</strong></summary>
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
<summary><strong>🚫 What Pulse Deliberately Does Not Do (Non-Goals)</strong></summary>
<br />

- **Not a cloud APM:** Use Pulse locally and in CI; ship production OTLP traces to Tempo, Honeycomb, or Datadog with the exact same instrumentation.
- **Not a closed wire format:** Export standard OTLP JSON or Chrome Trace Format anytime.
- **No phone-home analytics:** Zero outbound network traffic.

</details>

<details>
<summary><strong>🗺️ Roadmap &amp; Acknowledgments</strong></summary>
<br />

- [x] Embedded OTLP collector, SQLite WAL, N+1 detector, CI budget gate
- [ ] Zed &amp; VS Code inline span diagnostics
- [ ] Linux eBPF zero-instrumentation tracing

Inspired by [Kurohi](https://github.com/aswin402/kurohi), [othneildrew/Best-README-Template](https://github.com/othneildrew/Best-README-Template), and the OpenTelemetry community.

</details>

---

<a id="colophon"></a>
<div align="center">

<sub><strong>Colophon</strong> &middot; Crafted in Rust &amp; TypeScript &middot; MIT License &middot; <a href="#readme-top">Back to top ↑</a></sub>

<br /><br />
<img src="../../assets/footer-kurohi-torii-horizon.svg" alt="Kurohi Blood Moon and Mountain Horizon Footer" width="100%">

</div>

<!-- REFERENCE LINKS -->
[rel-badge]: https://img.shields.io/badge/RELEASE-v2.4.0-ff2414?style=for-the-badge&labelColor=0d090a
[tour-url]: #the-sixty-second-tour
[stack-badge]: https://img.shields.io/badge/STACK-RUST_%2B_TS-ff8c42?style=for-the-badge&labelColor=0d090a&logo=rust&logoColor=ffd07b
[pipe-url]: #why-its-fast-execution-pipeline
[craft-badge]: https://img.shields.io/badge/P99_INGEST-0.84ms-5ee6b0?style=for-the-badge&labelColor=0d090a
[story-url]: #why-pulse-exists
[lic-badge]: https://img.shields.io/badge/LICENSE-MIT-78dcff?style=for-the-badge&labelColor=0d090a
[colophon-url]: #colophon

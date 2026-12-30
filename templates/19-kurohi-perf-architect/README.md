<!-- Style 19: Kurohi Performance & Systems Forge (Split Emblem Hero + Speed First + Secrets Contract + Accordion + Seismograph Footer) -->
<a id="readme-top"></a>

<!-- STYLE 03-INSPIRED SPLIT EMBELEM HERO TABLE -->
<table>
  <tr>
    <td width="190" align="center" valign="middle">
      <img src="../../assets/logo-pulse-kurohi-emblem.jpg" alt="Pulse — Japanese Neo-Traditional Emblem" width="164" height="164">
    </td>
    <td valign="middle">
      <h1>PULSE &nbsp;<sub><code>v2.4.0</code></sub></h1>
      <p><strong>Local-first OpenTelemetry collector, task orchestrator, and live trace engine forged in Rust.</strong></p>
      <p>
        <img src="https://img.shields.io/badge/P99_INGEST-0.84ms-ff2414?style=for-the-badge&labelColor=0d090a" alt="P99 Latency">
        <img src="https://img.shields.io/badge/THROUGHPUT-148K%2FS-ff8c42?style=for-the-badge&labelColor=0d090a" alt="Throughput">
        <img src="https://img.shields.io/badge/RSS-18.4_MB-ffd07b?style=for-the-badge&labelColor=0d090a" alt="Memory">
        <img src="https://img.shields.io/badge/BINARY-6.4_MB-5ee6b0?style=for-the-badge&labelColor=0d090a" alt="Binary Size">
        <img src="https://img.shields.io/badge/LICENSE-MIT-78dcff?style=for-the-badge&labelColor=0d090a" alt="License">
      </p>
    </td>
  </tr>
</table>

---

### Observability belongs in your feedback loop, not just your incident war room.

> *You shouldn't have to deploy to staging—or boot four Docker containers—just to find out an endpoint runs forty-seven SQL queries.*

---

## Visual Benchmark Breakdown

Measured on Apple M3 Pro &amp; AMD Ryzen 9 7950X ingesting realistic 8-span checkout traces over `OTLP/gRPC` with WAL durability enabled.

| Metric | Pulse `v2.4` | OTel + Jaeger (Docker) | Zipkin (JVM) | Improvement |
| :--- | :---: | :---: | :---: | :---: |
| **Cold start to ready** | **142 ms** | 18,400 ms | 6,200 ms | **129x faster** |
| **P99 ingest latency** | **0.84 ms** | 14.60 ms | 28.90 ms | **17.4x lower** |
| **Peak throughput** | **148,200 spans/s** | 41,500 spans/s | 19,800 spans/s | **3.6x higher** |
| **Steady-state RSS** | **18.4 MB** | 1,180 MB | 540 MB | **64x smaller** |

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

## Quick Start & Live UI

```sh
brew install pulse-kit/tap/pulse && pulse init && pulse dev --trace --ui
```

<div align="center">
  <img src="../../assets/preview-terminal-kurohi.svg" alt="Pulse Kurohi OLED Terminal Preview" width="92%">
</div>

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

## Interactive Deep-Dive Drawers

<details>
<summary><strong>🖥️ Web Trace Waterfall Preview</strong></summary>
<br />
<img src="../../assets/preview-dashboard-kurohi.svg" alt="Pulse Dashboard Kurohi Preview" width="100%">
</details>

<details>
<summary><strong>🧪 Reproduce Benchmarks Locally</strong></summary>
<br />

```sh
pulse bench --synthetic --spans 100000 --concurrency 8 --report-json bench.json
cargo bench --workspace -- --save-baseline v2.4
```

</details>

<details>
<summary><strong>🐳 Docker Compose &amp; CI Gate Snippets</strong></summary>
<br />

```yaml
services:
  pulse:
    image: ghcr.io/pulse-kit/pulse:2.4.0
    read_only: true
    security_opt: ["no-new-privileges:true"]
    ports: ["127.0.0.1:4317:4317", "127.0.0.1:4318:4318"]
    environment:
      PULSE_RETENTION: "72h"
      PULSE_LOG_FORMAT: "json"
```

</details>

<details>
<summary><strong>🤝 Contributing, Roadmap &amp; License</strong></summary>
<br />

- [x] Zero-copy OTLP collector &amp; SQLite WAL storage
- [x] Automatic N+1 SQL detection &amp; CI regression gate
- [ ] Zed / VS Code inline latency lenses
- [ ] Linux eBPF zero-instrumentation tracing

Run `cargo test --workspace && cargo clippy --all-targets -- -D warnings` before submitting a PR. Released under the **MIT License**.

</details>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<div align="center">
  <img src="../../assets/footer-kurohi-pulse-ecg.svg" alt="Kurohi Black-Fire Seismograph Waveform Footer" width="100%">
</div>

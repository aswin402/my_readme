<!-- Style 17: Kurohi × Best-README-Template Edition (othneildrew Structure + Neo-Traditional Emblem + Benchmarks + Secrets + Accordion) -->
<a id="readme-top"></a>

<!-- PROJECT SHIELDS (Kurohi for-the-badge palette) -->
<div align="center">

[![Contributors][contributors-shield]][contributors-url]
[![Stargazers][stars-shield]][stars-url]
[![P99 Latency][latency-shield]][benchmarks-url]
[![Build][ci-shield]][usage-url]
[![MIT License][license-shield]][license-url]

</div>

<!-- CENTERED NEO-TRADITIONAL EMBLEM HERO -->
<br />
<div align="center">
  <a href="#about-the-project">
    <img src="../../assets/logo-pulse-kurohi-emblem.jpg" alt="Pulse — Japanese Neo-Traditional Ink & Watercolor Emblem" width="168" height="168">
  </a>

  <h1 align="center">PULSE</h1>

  <p align="center">
    Local-first developer telemetry, task runner, and live trace inspector forged in a single 6.4 MB binary.
    <br />
    <a href="#getting-started"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="#about-the-project">Live Preview</a>
    &middot;
    <a href="#visual-benchmark-breakdown">Benchmarks</a>
    &middot;
    <a href="#configuration--secrets-contract">Security &amp; Config</a>
    &middot;
    <a href="#contributing">Report Bug</a>
  </p>
</div>

<!-- COLLAPSIBLE TABLE OF CONTENTS (othneildrew signature) -->
<details>
  <summary><strong>Table of Contents</strong></summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li><a href="#visual-benchmark-breakdown">Visual Benchmark Breakdown</a></li>
    <li><a href="#why-its-fast-execution-pipeline">Why It's Fast: Execution Pipeline</a></li>
    <li><a href="#getting-started">Getting Started</a></li>
    <li><a href="#configuration--secrets-contract">Configuration &amp; Secrets Contract</a></li>
    <li><a href="#usage--reference-accordion">Usage &amp; Reference Accordion</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

---

<!-- ABOUT THE PROJECT -->
## About The Project

### Observability belongs in your feedback loop, not just your incident war room.

> *You shouldn't have to deploy to staging—or boot four Docker containers—just to find out an endpoint runs forty-seven SQL queries.*

<div align="center">
  <img src="../../assets/preview-dashboard-kurohi.svg" alt="Pulse Kurohi Dashboard Preview" width="96%">
</div>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>🔥 Zero Container Overhead</strong><br />
      One static Rust binary with embedded SQLite WAL storage and OTLP gRPC/HTTP ingestion.
    </td>
    <td width="50%" valign="top">
      <strong>🔍 Real-Time N+1 SQL Alerts</strong><br />
      Flags slow or duplicate queries directly in your terminal stream with exact file and line numbers.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>⚡ Correlated Task Supervisor</strong><br />
      Run your API, worker, and frontend together while every log line links straight to its trace waterfall.
    </td>
    <td width="50%" valign="top">
      <strong>🛡️ Automated CI Regression Gates</strong><br />
      Commit p95 latency budgets in <code>pulse.toml</code> and block regressions in GitHub Actions.
    </td>
  </tr>
</table>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

<p>
  <a href="https://www.rust-lang.org/"><img src="https://img.shields.io/badge/Rust-0d090a?style=for-the-badge&logo=rust&logoColor=ff4533" alt="Rust"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-0d090a?style=for-the-badge&logo=typescript&logoColor=78dcff" alt="TypeScript"></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-0d090a?style=for-the-badge&logo=react&logoColor=ffd07b" alt="React"></a>
  <a href="https://sqlite.org/"><img src="https://img.shields.io/badge/SQLite_WAL-0d090a?style=for-the-badge&logo=sqlite&logoColor=5ee6b0" alt="SQLite"></a>
  <a href="https://opentelemetry.io/"><img src="https://img.shields.io/badge/OpenTelemetry-0d090a?style=for-the-badge&logo=opentelemetry&logoColor=c482ff" alt="OpenTelemetry"></a>
</p>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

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

<p align="right">(<a href="#readme-top">back to top</a>)</p>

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

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- GETTING STARTED -->
## Getting Started

1. **Install the binary**
   ```sh
   brew install pulse-kit/tap/pulse
   # or: cargo install pulse-cli --locked
   ```
2. **Initialize your workspace**
   ```sh
   pulse init
   ```
3. **Launch collector + live UI**
   ```sh
   pulse dev --trace --ui
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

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

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## Usage & Reference Accordion

<details>
<summary><strong>💻 Terminal Preview &amp; CLI Commands</strong></summary>
<br />

<img src="../../assets/preview-terminal-kurohi.svg" alt="Pulse Terminal Output" width="100%">

```sh
pulse trace top --window 10m --sort p95
pulse trace diff baseline candidate
pulse bench --suite api --max-p95 15ms --ci
```

</details>

<details>
<summary><strong>🧩 Language SDK Snippets (TS, Rust, Python, Go)</strong></summary>
<br />

- **TypeScript:** `bun add @pulse-kit/sdk` → `app.use(pulseMiddleware({ service: "api" }))`
- **Rust:** `cargo add pulse-tracing` → `.with(PulseLayer::local("api"))`
- **Python:** `uv add pulse-py` → `app.add_middleware(PulseMiddleware, service="api")`
- **Go:** `go get github.com/pulse-kit/pulse-go` → `pulse.Middleware("api")(mux)`

</details>

<details>
<summary><strong>❓ Troubleshooting &amp; FAQ</strong></summary>
<br />

- **Port `4317`/`4318` occupied?** Pass `--grpc-addr` / `--http-addr` or run `pulse doctor`.
- **Commit `.pulse/traces.db`?** No—keep `.pulse/` gitignored and use `pulse export` to share traces.

</details>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- ROADMAP -->
## Roadmap

- [x] Embedded OTLP gRPC &amp; HTTP collector
- [x] Live span waterfall &amp; N+1 SQL query detector
- [x] CI latency regression gate (`pulse bench`)
- [ ] IDE Diagnostics (Zed &amp; VS Code inline span lenses)
- [ ] Native eBPF zero-instrumentation mode for Linux

<!-- CONTRIBUTING -->
## Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feat/amazing-feature`)
3. Run tests (`cargo test --workspace && bun test`)
4. Commit your Changes (`git commit -m 'feat: add amazing feature'`)
5. Open a Pull Request

<!-- LICENSE -->
## License

Distributed under the **MIT License**. See `LICENSE` for more information.

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [Kurohi Theme Family](https://github.com/aswin402/kurohi) — OLED-Black, Washi &amp; Crimson Ember color architecture
* [othneildrew/Best-README-Template](https://github.com/othneildrew/Best-README-Template) — Structural layout &amp; reference-link discipline
* [OpenTelemetry Specification](https://opentelemetry.io/) — Vendor-neutral OTLP trace format

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/footer-kurohi-sumie-seal-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="../../assets/footer-kurohi-sumie-seal-light.png">
    <img alt="Kurohi Sumi-e Waves and Vermilion Hanko Seal Footer" src="../../assets/footer-kurohi-sumie-seal-dark.png" width="100%">
  </picture>
</div>

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/badge/CONTRIBUTORS-24-ff2414?style=for-the-badge&labelColor=0d090a&logo=github&logoColor=f2ecec
[contributors-url]: #contributing
[stars-shield]: https://img.shields.io/badge/STARS-4.2K-ff8c42?style=for-the-badge&labelColor=0d090a&logo=github&logoColor=ffd07b
[stars-url]: #readme-top
[latency-shield]: https://img.shields.io/badge/P99_INGEST-0.84ms-ffd07b?style=for-the-badge&labelColor=0d090a
[benchmarks-url]: #visual-benchmark-breakdown
[ci-shield]: https://img.shields.io/badge/CI-PASSING-5ee6b0?style=for-the-badge&labelColor=0d090a&logo=githubactions&logoColor=5ee6b0
[usage-url]: #usage--reference-accordion
[license-shield]: https://img.shields.io/badge/LICENSE-MIT-78dcff?style=for-the-badge&labelColor=0d090a
[license-url]: #license

<!-- Style 10: Interactive Collapsible Accordion (Compact & Zero Scroll-Fatigue Style) -->

<div align="center">
  <img src="../../assets/logo-mark.svg" alt="Pulse Logo" width="68" height="68">
  <h1>Pulse</h1>
  <p><strong>Local-first developer telemetry, task runner, and live trace inspector in one 6.4 MB binary.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/v2.4.0-0284C7?style=flat-square" alt="Version">
    <img src="https://img.shields.io/badge/p99-0.84ms-10B981?style=flat-square" alt="Latency">
    <img src="https://img.shields.io/badge/SQLite_WAL-embedded-334155?style=flat-square" alt="Storage">
    <img src="https://img.shields.io/badge/License-MIT-4F46E5?style=flat-square" alt="License">
  </p>
</div>

```sh
brew install pulse-kit/tap/pulse && pulse init && pulse dev --trace --ui
```

> Everything stays neatly folded below—expand only the sections you need.

---

<details open>
<summary><strong>📸 1. Visual Previews (Dashboard &amp; Terminal)</strong></summary>
<br />

**Live Web Trace Waterfall (`http://localhost:4318`)**

<img src="../../assets/preview-dashboard.svg" alt="Pulse Dashboard Preview" width="100%">

<br />

**Terminal Task Runner &amp; Slow-Query Alerts**

<img src="../../assets/preview-terminal.svg" alt="Pulse Terminal Preview" width="100%">

</details>

<details>
<summary><strong>📦 2. Installation Options (Homebrew, Cargo, Bun, Docker, Binary)</strong></summary>
<br />

| Platform / Manager | Command |
| :--- | :--- |
| **Homebrew** (macOS &amp; Linux) | `brew install pulse-kit/tap/pulse` |
| **Cargo** (Rust 1.85+) | `cargo install pulse-cli --locked` |
| **Bun / npm** | `bun add -g @pulse-kit/cli` |
| **Shell installer** | `curl -fsSL https://get.pulse-kit.dev \| sh` |
| **Docker** | `docker run --rm -p 4317:4317 -p 4318:4318 ghcr.io/pulse-kit/pulse:2.4` |

</details>

<details>
<summary><strong>⚙️ 3. Configuration Reference (<code>pulse.toml</code>)</strong></summary>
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
n_plus_one_threshold = 5

[tasks.api]
cmd = "bun run dev"
watch = ["src/**"]
env = { OTEL_EXPORTER_OTLP_ENDPOINT = "http://127.0.0.1:4317" }

[tasks.worker]
cmd = "cargo run --bin worker"
depends_on = ["api"]
```

</details>

<details>
<summary><strong>💻 4. CLI Command Cheatsheet</strong></summary>
<br />

| Command | Purpose |
| :--- | :--- |
| `pulse init` | Auto-detect repo stacks and create `pulse.toml` |
| `pulse dev --trace --ui` | Start tasks, OTLP collector, and web dashboard |
| `pulse trace top --sort p95` | Rank slowest endpoints and database queries |
| `pulse trace tail --kind db` | Stream SQL spans live in your terminal |
| `pulse bench --max-p95 15ms --ci` | Fail CI if performance budgets regress |
| `pulse export --format chrome` | Export traces for Chrome DevTools Performance tab |
| `pulse doctor` | Check port availability, SQLite WAL, and SDK wiring |

</details>

<details>
<summary><strong>🧩 5. SDK Quickstarts (TypeScript, Rust, Python, Go)</strong></summary>
<br />

- **TypeScript:** `bun add @pulse-kit/sdk` → `app.use(pulseMiddleware({ service: "api" }))`
- **Rust:** `cargo add pulse-tracing` → `.with(PulseLayer::local("api"))`
- **Python:** `uv add pulse-py` → `app.add_middleware(PulseMiddleware, service="api")`
- **Go:** `go get github.com/pulse-kit/pulse-go` → `pulse.Middleware("api")(mux)`

Any standard OpenTelemetry SDK works out of the box by pointing `OTEL_EXPORTER_OTLP_ENDPOINT` to `http://127.0.0.1:4317`.

</details>

<details>
<summary><strong>🏗️ 6. Architecture &amp; Data Flow</strong></summary>
<br />

```mermaid
flowchart LR
    Apps["Local Services"] -->|OTLP gRPC/HTTP| Ring["16k Ring Buffer"]
    Ring -->|50ms Batch| SQLite[("SQLite WAL")]
    Ring -->|Live SSE| UI["Web Inspector :4318"]
    Ring -->|Rules| Alert["Slow-Query & N+1 Alerts"]
```

Pulse never blocks your application: spans enter a lock-free ring buffer (`< 1ms` ack), batch-flush to `.pulse/traces.db`, and stream live to the embedded React UI.

</details>

<details>
<summary><strong>❓ 7. Troubleshooting &amp; FAQ</strong></summary>
<br />

**Q: Port `4317` or `4318` is already in use by another collector.**
Run `pulse dev --grpc-addr 127.0.0.1:14317 --http-addr 127.0.0.1:14318` or update `[collector]` in `pulse.toml`.

**Q: Should I commit `.pulse/traces.db` to Git?**
No—`pulse init` adds `.pulse/` to `.gitignore` automatically. Use `pulse export` when sharing a trace with teammates.

**Q: Does Pulse send any analytics or telemetry externally?**
Never. Zero outbound network connections.

</details>

<details>
<summary><strong>🗺️ 8. Roadmap &amp; Recent Changelog</strong></summary>
<br />

- **v2.4.0** — Added SQL N+1 detector, zstd attribute compression, and `pulse trace diff`.
- **v2.3.0** — Added Go &amp; Python SDKs and Chrome Trace export.
- **Upcoming:** VS Code inline latency lenses, Neovim LSP bridge, Linux eBPF auto-capture.

</details>

<details>
<summary><strong>🤝 9. Contributing &amp; License</strong></summary>
<br />

1. Fork and branch (`git checkout -b feat/my-change`).
2. Run `cargo test --workspace && bun test`.
3. Open a pull request describing the user-facing change.

Distributed under the **MIT License**.

</details>

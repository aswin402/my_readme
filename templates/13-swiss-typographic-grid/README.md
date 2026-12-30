<!-- Style 13: Swiss International Typographic Grid (Clean Technical Manual Style) -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/banner-swiss-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/banner-swiss-light.svg">
  <img alt="Pulse Technical Specification" src="../../assets/banner-swiss-light.svg" width="100%">
</picture>

<br />

| Document | Subject | Revision | License |
| :--- | :--- | :--- | :--- |
| Technical Manual | Pulse Telemetry & Task Runtime | `2.4.0` | MIT |

---

## 01 / Overview

Pulse is a standalone, local-first OpenTelemetry collector and process supervisor. It replaces multi-container observability stacks during local development and continuous integration with one statically linked binary and an embedded SQLite Write-Ahead Log store.

No external services are required. No network traffic leaves the host machine.

---

## 02 / Technical Specifications

| Parameter | Specification |
| :--- | :--- |
| **Executable Format** | Single static binary (Rust 1.85+ MSRV) |
| **Compressed Binary Size** | `6.4 MB` (includes embedded web inspector) |
| **Ingestion Protocols** | `OTLP/gRPC` (`:4317`), `OTLP/HTTP` (`:4318`) |
| **Persistence Engine** | Embedded SQLite 3 (WAL mode, `zstd` attribute dictionary) |
| **P99 Ingestion Latency** | `0.84 ms` (at 10k spans/s sustained) |
| **Memory Envelope** | `18.4 MB` RSS steady-state (`16,384` bounded ring slots) |
| **Retention Default** | `7 days` (automated 15-minute background prune) |

---

## 03 / Installation

Select one installation method matching your operating environment.

```sh
# macOS / Linux (Homebrew)
brew install pulse-kit/tap/pulse

# Rust Toolchain
cargo install pulse-cli --locked

# JavaScript Runtime
bun add -g @pulse-kit/cli
```

Verify installation and host environment readiness:

```sh
pulse --version
pulse doctor
```

---

## 04 / Operation

### Workspace Bootstrap

```sh
pulse init
pulse dev --trace --ui
```

### Command Grammar

| Subcommand | Arguments | Output |
| :--- | :--- | :--- |
| `pulse init` | `[--force]` | Writes `pulse.toml` to repository root |
| `pulse dev` | `[--trace] [--ui] [--no-watch]` | Runs supervised tasks and OTLP collector |
| `pulse trace top` | `[--window 10m] [--sort p95\|count]` | Ranked latency table (`stdout` or `--format json`) |
| `pulse trace diff` | `<baseline> <candidate>` | Delta report across two named benchmark tags |
| `pulse bench` | `[--suite NAME] [--max-p95 MS] [--ci]` | Exits `0` on pass, `3` on budget regression |
| `pulse export` | `[--format otlp\|chrome\|ndjson]` | Writes portable trace archive to `stdout` or `--out` |

### Interactive Console Bindings

| Key | Operation |
| :--- | :--- |
| <kbd>o</kbd> | Launch default browser to `http://127.0.0.1:4318` |
| <kbd>f</kbd> | Filter live stream by service or status |
| <kbd>s</kbd> | Cycle sort column (`p95`, `p99`, `errors`) |
| <kbd>c</kbd> | Clear active ring buffer view |
| <kbd>r</kbd> | Restart all supervised processes |
| <kbd>q</kbd> | Flush WAL checkpoint and terminate |

---

## 05 / Configuration Schema (`pulse.toml`)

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

---

## 06 / Interface Preview

<img src="../../assets/preview-dashboard.svg" alt="Pulse Interface Specification" width="100%">

---

## 07 / Maintenance & Licensing

| Item | Reference |
| :--- | :--- |
| **Test Verification** | `cargo test --workspace && bun test` |
| **Lint Verification** | `cargo clippy --all-targets -- -D warnings` |
| **Issue Tracking** | `github.com/pulse-kit/pulse/issues` |
| **License** | MIT License (`LICENSE`) |

---

<sub>PULSE SPECIFICATION · REV 2.4.0 · END OF DOCUMENT</sub>

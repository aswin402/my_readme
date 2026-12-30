<!-- Style 02: Ultra-Minimalist Craft (Vercel / Linear / shadcn Style) -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/wordmark-minimal-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/wordmark-minimal-light.svg">
  <img alt="Pulse" src="../../assets/wordmark-minimal-light.svg" width="460">
</picture>

Local-first developer telemetry, task orchestration, and live span inspection in a single binary. Built to run on your machine with zero cloud setup, sub-millisecond overhead, and SQLite persistence.

[Quick Start](#quick-start) / [Commands](#commands) / [Configuration](#configuration) / [Architecture](#architecture) / [License](#license)

---

## Install

```sh
brew install pulse-kit/tap/pulse
```

Or via Cargo / Bun:

```sh
cargo install pulse-cli
bun add -D @pulse-kit/sdk
```

## Quick Start

Initialize a workspace configuration and launch the collector with the live trace inspector.

```sh
pulse init
pulse dev --trace --ui
```

Point any OpenTelemetry-compatible service to `http://127.0.0.1:4317`, or attach the TypeScript middleware:

```ts
import { pulse } from "@pulse-kit/sdk";

export default pulse({
  service: "checkout-api",
  slowQueryMs: 25,
});
```

Open `http://localhost:4318` to inspect incoming traces, SQL spans, and task logs in real time.

## Commands

| Command | Description |
| :--- | :--- |
| `pulse init` | Create a `pulse.toml` in the current repository. |
| `pulse dev` | Run workspace tasks with local OTLP collection enabled. |
| `pulse trace top` | List the slowest routes and spans from the active session. |
| `pulse bench` | Execute latency assertions and fail on regressions. |
| `pulse export` | Export trace snapshots as JSON or Chrome Trace Format. |

## Configuration

Pulse reads `pulse.toml` from the repository root. Every setting has a sensible default.

```toml
[collector]
grpc = "127.0.0.1:4317"
http = "127.0.0.1:4318"
retention = "7d"

[budgets]
http_p95_ms = 20
sql_query_ms = 25

[tasks.api]
cmd = "bun run dev"
watch = ["src/**"]
```

## Architecture

Pulse runs in-process without external daemons. Incoming OTLP spans pass through a bounded lock-free ring buffer before flushing in micro-batches to an embedded SQLite WAL database (`.pulse/traces.db`). The web inspector streams live events over Server-Sent Events directly from the same binary.

## Contributing

Read [CONTRIBUTING.md](#contributing) before opening a pull request. Run the local test suite before pushing:

```sh
cargo test --workspace
```

## License

MIT. See [LICENSE](#license).

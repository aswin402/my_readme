<!-- Style 07: Documentation Hub & Quick-Nav Portal (Vite / Astro / Turborepo Monorepo Style) -->

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/banner-universal-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/banner-universal-light.svg">
  <img alt="Pulse Documentation Hub" src="../../assets/banner-universal-dark.svg" width="100%">
</picture>

<br />

**The local-first developer telemetry & workspace orchestration monorepo.**

<p>
  <a href="#quick-start">Quick Start</a> &nbsp;|&nbsp;
  <a href="#packages">Packages</a> &nbsp;|&nbsp;
  <a href="#documentation-directory">Docs Directory</a> &nbsp;|&nbsp;
  <a href="#framework-starters">Starters</a> &nbsp;|&nbsp;
  <a href="#workspace-commands">Commands</a> &nbsp;|&nbsp;
  <a href="#community--support">Community</a>
</p>

![Monorepo](https://img.shields.io/badge/monorepo-Cargo_%2B_Bun-0F172A?style=flat-square)
![Latest Release](https://img.shields.io/badge/release-v2.4.0-0284C7?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square)
![Rust](https://img.shields.io/badge/Rust-1.85+-EA580C?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-10B981?style=flat-square)

</div>

---

## Quick Start

```sh
# 1. Install the CLI
brew install pulse-kit/tap/pulse

# 2. Scaffold pulse.toml in your project
pulse init

# 3. Boot your stack with live OTLP trace collection
pulse dev --trace --ui
```

> [!TIP]
> Already using OpenTelemetry? Skip the SDK and simply run `OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4317` against `pulse dev`.

---

## Packages

All official CLI crates, runtime SDKs, and UI packages are developed and versioned in this repository.

| Package | Registry | Version | Purpose | Docs |
| :--- | :---: | :---: | :--- | :--- |
| **`pulse-cli`** | Crates / Brew | ![v2.4.0](https://img.shields.io/badge/v2.4.0-0284C7?style=flat-square) | Core binary, OTLP collector, SQLite WAL store, TUI | [CLI Guide](#documentation-directory) |
| **`@pulse-kit/sdk`** | npm / JSR | ![v2.4.0](https://img.shields.io/badge/v2.4.0-3178C6?style=flat-square) | Zero-dep TypeScript middleware for Node, Bun, Deno | [TS SDK](#framework-starters) |
| **`@pulse-kit/react`** | npm | ![v2.4.0](https://img.shields.io/badge/v2.4.0-0EA5E9?style=flat-square) | Embeddable waterfall & flamegraph UI components | [UI Kit](#documentation-directory) |
| **`pulse-tracing`** | crates.io | ![v2.4.0](https://img.shields.io/badge/v2.4.0-EA580C?style=flat-square) | Native `tracing-subscriber` layer for Rust services | [Rust SDK](#framework-starters) |
| **`pulse-py`** | PyPI | ![v2.3.1](https://img.shields.io/badge/v2.3.1-059669?style=flat-square) | ASGI/WSGI middleware for FastAPI, Starlette, Django | [Python SDK](#framework-starters) |
| **`pulse-go`** | Go Modules | ![v2.3.0](https://img.shields.io/badge/v2.3.0-0891B2?style=flat-square) | Idiomatic `net/http`, Chi, and Gin instrumentation | [Go SDK](#framework-starters) |

---

## Documentation Directory

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🧭 Getting Started</h3>
      <ul>
        <li><a href="#quick-start">Installation &amp; First Trace (2 min)</a></li>
        <li><a href="#framework-starters">Framework Integration Guides</a></li>
        <li><a href="#workspace-commands">Monorepo Task Orchestration</a></li>
        <li><a href="#packages">Migrating from Docker Jaeger / Zipkin</a></li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>⚙️ Core Concepts &amp; Operations</h3>
      <ul>
        <li><a href="#documentation-directory"><code>pulse.toml</code> Full Schema Reference</a></li>
        <li><a href="#documentation-directory">SQL N+1 &amp; Slow-Query Budgets</a></li>
        <li><a href="#documentation-directory">CI Regression Gates with GitHub Actions</a></li>
        <li><a href="#documentation-directory">SQLite WAL Storage &amp; Retention Tuning</a></li>
      </ul>
    </td>
  </tr>
</table>

---

## Framework Starters

<details open>
<summary><strong>TypeScript (Next.js / Hono / Express)</strong></summary>

```ts
import { pulseMiddleware } from "@pulse-kit/sdk";
import { Hono } from "hono";

const app = new Hono();
app.use("*", pulseMiddleware({ service: "web-api", slowQueryMs: 25 }));
```

</details>

<details>
<summary><strong>Rust (Axum + Tokio)</strong></summary>

```rust
use pulse_tracing::PulseLayer;
use tracing_subscriber::prelude::*;

tracing_subscriber::registry()
    .with(PulseLayer::local("orders-svc"))
    .init();
```

</details>

<details>
<summary><strong>Python (FastAPI)</strong></summary>

```python
from fastapi import FastAPI
from pulse_py import PulseMiddleware

app = FastAPI()
app.add_middleware(PulseMiddleware, service="billing-api", slow_query_ms=25)
```

</details>

<details>
<summary><strong>Go (net/http &amp; Gin)</strong></summary>

```go
mux := http.NewServeMux()
handler := pulse.Middleware("auth-svc", pulse.WithSlowQuery(25*time.Millisecond))(mux)
```

</details>

---

## Workspace Commands

For contributors developing inside this monorepo:

| Command | Scope | Action |
| :--- | :--- | :--- |
| `bun install` | JS / UI | Install SDK and Web Inspector dependencies |
| `cargo test --workspace` | Rust | Run all core, ingestor, and storage tests |
| `bun run --filter '*' test` | JS / TS | Run TypeScript SDK and UI component tests |
| `cargo build --release` | Full | Bundle UI assets and compile standalone binary |
| `bun run lint && cargo clippy` | All | Run formatting, typecheck, and lint gates |

---

## Community & Support

| Channel | Use For |
| :--- | :--- |
| **GitHub Discussions** | Architecture Q&A, showcase setups, RFC proposals |
| **GitHub Issues** | Reproducible bug reports and feature requests |
| **Discord (`#pulse-dev`)** | Real-time contributor chat and release announcements |
| **Security (`SECURITY.md`)** | Responsible disclosure of security vulnerabilities |

---

<p align="center">
  MIT License &copy; Pulse Contributors &middot; <a href="#quick-start">Back to top</a>
</p>

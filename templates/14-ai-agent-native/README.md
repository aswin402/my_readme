<!-- Style 14: AI & Agent-Native Project README (2026 Dual-Audience Human + LLM Style) -->

# Pulse

**Local-first OpenTelemetry collector, task runner, and live trace inspector — built for human engineers and AI coding agents alike.**

![Version](https://img.shields.io/badge/v2.4.0-0284C7?style=flat-square)
![MCP Ready](https://img.shields.io/badge/MCP-server_included-8B5CF6?style=flat-square)
![Agent Spec](https://img.shields.io/badge/AGENTS.md-verified-10B981?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-334155?style=flat-square)

---

## Human Quick Start (30 Seconds)

```sh
brew install pulse-kit/tap/pulse
pulse init
pulse dev --trace --ui
```

Open `http://localhost:4318` to inspect live request waterfalls, SQL N+1 warnings, and correlated task logs.

---

## For AI Coding Agents & LLMs

> [!NOTE]
> **Agent Entrypoint:** Before modifying this repository, read `onpkg.json` (project architecture & package manager), `AGENTS.md` (coding conventions), and `docs/decisions/` (ADRs). Full plain-text documentation for LLM ingestion is published at `llms.txt`.

### One-Line Setup Prompt (Copy into Your AI Coding Agent)

```text
Install Pulse (`brew install pulse-kit/tap/pulse` or `cargo install pulse-cli`), run `pulse init`, wire `@pulse-kit/sdk` into the HTTP server entrypoint with `slowQueryMs: 25`, and verify traces arrive by running `pulse doctor` and `pulse bench --ci`.
```

### Connect Pulse as an MCP Server

Expose live local traces, slow SQL queries, and latency diffs directly to Claude Code, Antigravity, Cursor, or any MCP client:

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

**Available MCP Tools:**

| Tool | Purpose |
| :--- | :--- |
| `pulse_list_slow_traces` | Return top N slowest traces with full SQL statements and source file paths |
| `pulse_inspect_trace` | Fetch complete span tree, attributes, and error stack traces for a `trace_id` |
| `pulse_detect_n_plus_one` | Identify repeated query patterns across recent local requests |
| `pulse_diff_benchmarks` | Compare p50/p95/p99 latency between baseline and current branch |

---

## Canonical Commands (Humans & Agents)

Always use these exact commands; do not invent alternate build pipelines.

| Intent | Command | Expected Gate |
| :--- | :--- | :--- |
| **Install workspace deps** | `bun install` | Lockfile clean, exit `0` |
| **Run dev stack + collector** | `pulse dev --trace --ui` | Listening on `:4317` and `:4318` |
| **Run Rust test suite** | `cargo test --workspace` | All unit & WAL recovery tests pass |
| **Run TS SDK test suite** | `bun test` | Zero skipped/failed specs |
| **Lint & typecheck** | `cargo clippy --all-targets -- -D warnings && bun run typecheck` | Zero warnings |
| **Verify latency budgets** | `pulse bench --suite core --max-p95 15ms --ci` | Exit `0` (exit `3` = regression) |

---

## Project Architecture Map

```text
pulse/
├── onpkg.json             # Stack manifest (runtime, package manager, active skills)
├── AGENTS.md              # Agent working rules, style guide, and test boundaries
├── llms.txt               # Compact machine-readable architecture & API summary
├── crates/
│   ├── pulse-core/        # Span models, N+1 detector, budget evaluator (pure logic)
│   ├── pulse-ingest/      # OTLP gRPC (:4317) & HTTP (:4318) ingestion servers
│   ├── pulse-storage/     # SQLite WAL persistence & retention pruner
│   ├── pulse-mcp/         # Model Context Protocol stdio server
│   └── pulse-cli/         # Binary entrypoint, task supervisor, TUI
├── sdks/typescript/       # Zero-dependency @pulse-kit/sdk package
└── docs/decisions/        # Architecture Decision Records (ADRs)
```

---

## Hard Invariants & Guardrails

> [!IMPORTANT]
> Any human or automated pull request must preserve these invariants:
> 1. **Never block instrumented apps:** OTLP ingest handlers must push to the bounded ring buffer and return in `< 1.5ms` without awaiting SQLite disk I/O.
> 2. **Zero outbound telemetry:** Do not add external HTTP clients, crash reporters, or update pings to the collector binary.
> 3. **Bounded memory:** All in-memory buffers must declare explicit capacity caps and expose drop counters.
> 4. **Verify before reporting done:** Run `cargo test --workspace`, `bun test`, and `cargo clippy --all-targets -- -D warnings` after edits.

---

## License & Contributing

MIT License. Human contributors and agent-assisted PRs are both welcome—please link benchmark output (`pulse trace diff`) for performance-sensitive changes.

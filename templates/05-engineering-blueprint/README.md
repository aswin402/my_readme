<!-- Style 05: Architecture & Engineering Blueprint (Systems / ADR Style) -->

# Pulse — System Architecture & Engineering Guide

> **Status:** Production-Stable (`v2.4.0`) · **Runtime:** Rust 1.85+ (MSRV) · **Storage:** Embedded SQLite (WAL) · **License:** MIT

Pulse is a single-binary local observability collector and task orchestrator designed to give developers production-grade distributed tracing with deterministic resource bounds and zero external daemon dependencies.

---

## 1. Design Goals & Non-Functional Requirements

| Requirement | Target Guarantee | Enforcement Mechanism |
| :--- | :--- | :--- |
| **Ingestion Latency** | `< 1.5 ms` p99 OTLP ack | Non-blocking bounded ring buffer decouples network I/O from disk flush |
| **Memory Ceiling** | `< 32 MB` RSS steady-state | Fixed-capacity channel (`16,384` spans) with explicit drop counters |
| **Durability** | Survives `SIGKILL` without corruption | SQLite WAL mode with `synchronous = NORMAL` and batched transactions |
| **Zero External Deps** | Single static binary (`~6.4 MB`) | Bundled `libsqlite3`, embedded static UI assets (`rust-embed`) |
| **Determinism** | Identical behavior offline & in CI | No background telemetry, no external license/network calls |

---

## 2. High-Level System Topology

```mermaid
flowchart LR
    subgraph Workspace["Local Services & Tasks"]
        API["API Service (TS/Rust/Go)"]
        Worker["Queue Worker"]
        CLI["CLI Task Runner"]
    end

    subgraph Pulse["Pulse Single Binary (Rust)"]
        Ingest["OTLP Ingestor\n(gRPC :4317 / HTTP :4318)"]
        Ring["Bounded Ring Buffer\n(16k Spans · Lock-Free)"]
        Flusher["Batch Flusher\n(50ms or 512 Spans)"]
        Analyzer["Anomaly Engine\n(N+1 & Budget Evaluator)"]
        SSE["SSE Broadcaster"]
        Store[("SQLite WAL\n.pulse/traces.db")]
    end

    UI["Web Waterfall UI\n(Embedded SPA)"]

    API -->|OTLP Protobuf| Ingest
    Worker -->|OTLP HTTP| Ingest
    CLI -->|stdout / stderr| Analyzer
    Ingest --> Ring
    Ring --> Flusher
    Ring --> Analyzer
    Flusher -->|Batched TX| Store
    Analyzer -->|Alerts & Live Spans| SSE
    SSE -->|EventStream| UI
    Store -->|Query API| UI
```

---

## 3. Span Ingestion & Query Flow

```mermaid
sequenceDiagram
    autonumber
    participant App as Instrumented App
    participant Ingest as OTLP Ingestor
    participant Ring as Ring Buffer
    participant DB as SQLite WAL
    participant UI as Live Web UI

    App->>Ingest: ExportTraceServiceRequest (OTLP)
    Ingest->>Ring: try_push(SpanBatch)
    alt Buffer has capacity
        Ring-->>Ingest: Ok (accepted)
        Ingest-->>App: 200 OK (< 0.8ms)
        par Async Persistence
            Ring->>DB: BEGIN IMMEDIATE -> INSERT batch -> COMMIT
        and Real-Time Broadcast
            Ring->>UI: SSE push (trace_summary + slow alerts)
        end
    else Buffer saturated (backpressure)
        Ring-->>Ingest: Err(Full) -> increment pulse_dropped_spans_total
        Ingest-->>App: 429 Too Many Requests (Retry-After: 1)
    end
```

---

## 4. Architecture Decision Records (ADRs)

All irreversible design choices are tracked in `docs/decisions/`. Summary of active records:

| ADR | Decision | Context & Rationale | Accepted Trade-off |
| :--- | :--- | :--- | :--- |
| **ADR-001** | **SQLite WAL over RocksDB** | Developers need standard SQL querying, single-file portability, and inspectable `.db` snapshots. | Lower multi-node write throughput (acceptable: single-machine local scope). |
| **ADR-002** | **Drop-Newest Backpressure** | Local dev collectors must never OOM a developer's laptop during runaway infinite loops. | Spans beyond `16k` in flight are dropped with visible counter warnings. |
| **ADR-003** | **Embedded SPA via `rust-embed`** | Eliminates Node/CDN runtime dependencies and guarantees UI matches collector API version. | Adds `~900 KB` gzipped to the compiled binary. |
| **ADR-004** | **TOML over YAML Config** | Explicit types, unambiguous syntax, and native alignment with Rust/Python tooling. | Slightly more verbose for deeply nested task matrices. |

---

## 5. Failure Modes & Mitigations

> [!IMPORTANT]
> Pulse is designed to **fail open** with respect to user applications. A collector crash or disk-full error must never block or crash the instrumented service.

| Failure Mode | Detection Signal | Automated Mitigation |
| :--- | :--- | :--- |
| **Port `4317`/`4318` already in use** | `EADDRINUSE` on startup | Fail fast with owning PID diagnostics (`pulse doctor`) |
| **Disk full on `.pulse/traces.db`** | `SQLITE_FULL` write error | Switch collector to in-memory ring-only mode + emit terminal warning |
| **Runaway span storm (>50k/s)** | Ring buffer occupancy `> 90%` | Shed excess spans, expose `pulse_dropped_spans_total`, preserve process RSS |
| **Corrupted WAL after power loss** | SQLite integrity check on open | Auto-archive corrupt file to `.pulse/corrupt-<ts>.db` and initialize clean DB |

---

## 6. Repository Map

```text
pulse/
├── crates/
│   ├── pulse-core/        # Domain types, span normalization, anomaly detector
│   ├── pulse-ingest/      # Tonic gRPC & Axum HTTP OTLP receivers
│   ├── pulse-storage/     # SQLite WAL pool, schema migrations, retention pruner
│   ├── pulse-runner/      # Cross-platform PTY process supervisor & file watcher
│   └── pulse-cli/         # Binary entrypoint, TUI renderer, subcommand routing
├── ui/                    # React + Vite SPA embedded into pulse-cli at build time
├── sdks/                  # TypeScript, Python, and Go instrumentation packages
└── docs/decisions/        # Architecture Decision Records (MADR format)
```

---

## 7. Engineering Runbook

| Task | Command | Notes |
| :--- | :--- | :--- |
| **Build release binary** | `cargo build --release --locked` | Builds UI automatically via `build.rs` |
| **Run unit + integration tests** | `cargo nextest run --workspace` | Includes SQLite WAL crash-recovery tests |
| **Run OTLP ingestion benchmark** | `cargo bench -p pulse-ingest` | Outputs Criterion HTML report to `target/criterion` |
| **Static lint & audit** | `cargo clippy --all-targets -- -D warnings && cargo audit` | Required green gate in CI |
| **Check schema migrations** | `pulse doctor --verify-schema` | Validates forward-only SQLite migration checksums |

---

## 8. Contributing & License

Architectural changes require an ADR proposal in `docs/decisions/` before implementation. See `CONTRIBUTING.md` for workflow guidelines. Licensed under **MIT**.

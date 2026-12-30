<!-- Style 08: Data-Driven Benchmark & Specs Sheet (High-Performance Rust/Systems Style) -->

# Pulse ⚡ High-Performance Local Telemetry Engine

**Sub-millisecond OTLP ingestion, 148,000 spans/sec sustained throughput, and an 18.4 MB memory ceiling — compiled to a 6.4 MB static Rust binary.**

![Rust](https://img.shields.io/badge/written_in-Rust-000000?style=flat-square&logo=rust)
![P99 Ingest](https://img.shields.io/badge/p99_ingest-0.84_ms-10B981?style=flat-square)
![Throughput](https://img.shields.io/badge/throughput-148k_spans%2Fs-0284C7?style=flat-square)
![RSS Memory](https://img.shields.io/badge/RSS_memory-18.4_MB-6366F1?style=flat-square)
![Binary Size](https://img.shields.io/badge/binary-6.4_MB-334155?style=flat-square)

---

## Headline Metrics

Measured on an Apple M3 Pro (12-core, 36 GB RAM, macOS 15) and AMD Ryzen 9 7950X (Linux 6.12, NVMe Gen4) ingesting realistic 8-span checkout traces over `OTLP/gRPC`.

| Metric | Pulse `v2.4` | OTel Collector + Jaeger (Docker) | Zipkin (JVM) | Improvement |
| :--- | :---: | :---: | :---: | :---: |
| **Cold start to ready** | **142 ms** | 18,400 ms | 6,200 ms | **129x faster** |
| **P50 ingest latency** | **0.29 ms** | 2.10 ms | 3.40 ms | **7.2x lower** |
| **P99 ingest latency** | **0.84 ms** | 14.60 ms | 28.90 ms | **17.4x lower** |
| **Peak throughput** | **148,200 spans/s** | 41,500 spans/s | 19,800 spans/s | **3.6x higher** |
| **Steady-state RSS** | **18.4 MB** | 1,180 MB | 540 MB | **64x smaller** |
| **Disk footprint (1M spans)** | **42 MB** (SQLite WAL + zstd) | 310 MB | 485 MB | **7.4x smaller** |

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

## Reproduce These Benchmarks

Every number above is reproducible locally with zero external infrastructure:

```sh
# 1. Install Pulse
cargo install pulse-cli --locked

# 2. Run the built-in synthetic OTLP load generator (100,000 spans, 8 workers)
pulse bench --synthetic --spans 100000 --concurrency 8 --report-json bench-out.json

# 3. Run Criterion micro-benchmarks on the ingestion & compression crates
cargo bench --workspace -- --save-baseline v2.4
```

<details>
<summary><strong>Benchmark Environment &amp; Methodology Disclosure</strong></summary>

- **Payload profile:** 8 spans per trace, 12 attributes per span (~1.4 KB uncompressed protobuf per trace).
- **Warmup:** 10 seconds before measurement; 60-second sustained capture window.
- **Persistence:** Disk sync enabled (`PRAGMA synchronous = NORMAL`, WAL autocheckpoint = 1000 pages) — no cheating with `/dev/shm` or disabled durability.
- **Container baseline:** Official `jaegertracing/all-in-one:1.62` and `openzipkin/zipkin:3.4` with default memory limits.

</details>

---

## Quick Start & Tuning Flags

```sh
# Default local run (18 MB memory target)
pulse dev --trace --ui

# High-throughput CI / load-test profile (64k ring buffer, 2048 batch size)
pulse dev --ring-capacity 65536 --flush-batch 2048 --compression zstd
```

| Tuning Flag | Default | High-Throughput | Effect |
| :--- | :---: | :---: | :--- |
| `--ring-capacity` | `16384` | `65536` | Absorbs larger burst spikes before shedding |
| `--flush-batch` | `512` | `2048` | Reduces SQLite fsync frequency under heavy load |
| `--flush-interval` | `50ms` | `150ms` | Trades live UI latency for higher batch density |
| `--db-mode` | `wal` | `memory` | Ephemeral zero-disk-I/O mode for CI pipelines |

---

**License:** MIT · **Criterion Reports:** `target/criterion/report/index.html`

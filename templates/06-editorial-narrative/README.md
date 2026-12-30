<!-- Style 06: Long-Form Editorial Manifesto (Stripe / Basecamp / Essay Style) -->

# Pulse

### Observability belongs in your feedback loop, not just your incident war room.

> *You shouldn't have to deploy to staging—or boot four Docker containers—just to find out an endpoint runs forty-seven SQL queries.*

---

## Why Pulse exists

Most teams treat tracing as something that happens after code ships. You wire up an exporter, wait for traffic in staging, click through a hosted dashboard, and discover a slow query two days after you wrote the feature.

By then, your mental model of the code is already cold.

**Pulse** pulls distributed tracing, SQL inspection, and task orchestration back onto `localhost`. It ships as a single 6.4 MB binary with an embedded OpenTelemetry collector, a SQLite WAL database, and a browser waterfall UI. You start your dev server with `pulse dev`, hit an endpoint, and see every millisecond—and every slow query—in under a second.

No accounts. No API keys. No background daemons chewing through two gigabytes of laptop memory.

---

## The sixty-second tour

Install Pulse once, initialize your project, and run your usual dev workflow through it:

```sh
brew install pulse-kit/tap/pulse
pulse init
pulse dev --trace --ui
```

Now make a request to your local app. Pulse intercepts the OpenTelemetry spans your service emits, correlates them with your terminal logs, and updates the live waterfall at `http://localhost:4318`.

<p align="center">
  <img src="../../assets/preview-dashboard.svg" alt="Pulse waterfall showing request latency breakdown" width="92%">
</p>

If a database query crosses your configured latency threshold (say, `25ms`), Pulse surfaces the exact SQL statement and source file directly in your terminal stream while you are still editing the function.

---

## Core ideas

### 1. Local-first means zero friction
When observability takes 140 milliseconds to start and works on an airplane, you leave it running all day. Good instrumentation stops being an emergency debugging tool and becomes part of everyday craftsmanship.

### 2. Standards over lock-in
Pulse speaks native OpenTelemetry (`OTLP/gRPC` and `OTLP/HTTP`). If your app already uses OpenTelemetry SDKs, you point `OTEL_EXPORTER_OTLP_ENDPOINT` at `http://127.0.0.1:4317` and delete zero vendor code.

### 3. Performance budgets belong in Git
Performance rarely collapses overnight; it erodes two milliseconds at a time. Pulse lets you check a `pulse.toml` budget file into your repository and run `pulse bench --ci` on every pull request so regressions show up alongside failing unit tests.

> [!NOTE]
> Pulse stores all trace data inside `.pulse/traces.db` using SQLite Write-Ahead Logging. Add `.pulse/` to your `.gitignore`, or share a snapshot file with a teammate when reproducing a tricky bug.

---

## What Pulse deliberately does not do

Saying no clearly is how tools stay fast:

- **Not a long-term production APM.** Use Pulse locally and in CI; send production traffic to Grafana Tempo, Honeycomb, Datadog, or Jaeger using the exact same OTLP instrumentation.
- **Not a proprietary telemetry format.** You can export every trace as standard OTLP JSON or Chrome Trace Format at any time.
- **Not a cloud service.** Pulse never phones home, never collects analytics, and never requires a login.

---

## Getting deeper

- **Configuration reference:** Create a `pulse.toml` with `pulse init` to define tasks, watch globs, retention windows, and per-route latency budgets.
- **Language SDKs:** Lightweight helpers exist for TypeScript (`@pulse-kit/sdk`), Rust (`pulse-tracing`), Python (`pulse-py`), and Go (`pulse-go`).
- **Contributing:** Bug reports, small pull requests, and real-world trace benchmarks are always welcome. Run `cargo test --workspace` before submitting changes.

---

### Colophon

Built in Rust and TypeScript. Released under the **MIT License**.
Written for developers who care about the craft of fast software.

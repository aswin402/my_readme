<!-- Style 11: Production Ops & Enterprise-Ready (SRE / DevOps / Security Compliance Style) -->

# Pulse Collector & Task Runtime

![Release](https://img.shields.io/badge/release-v2.4.0-0F172A?style=flat-square)
![CI Pipeline](https://img.shields.io/badge/CI-passing-16A34A?style=flat-square)
![Test Coverage](https://img.shields.io/badge/coverage-94.2%25-0284C7?style=flat-square)
![Security Audit](https://img.shields.io/badge/cargo_audit-0_advisories-16A34A?style=flat-square)
![SLSA Level](https://img.shields.io/badge/SLSA-Level_3-4F46E5?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-334155?style=flat-square)

**Enterprise-grade local & ephemeral-CI OpenTelemetry trace collector with deterministic memory bounds, zero outbound telemetry, and verifiable supply-chain provenance.**

---

## Support Matrix

| Target Platform | Architecture | Binary Distribution | Container Image | Support Tier |
| :--- | :---: | :---: | :---: | :---: |
| **Linux** (glibc `>= 2.31` / musl) | `x86_64`, `aarch64` | Static binary / `.deb` / `.rpm` | `distroless/static` | Tier 1 (GA) |
| **macOS** (`>= 13.0` Ventura) | `arm64`, `x86_64` | Homebrew / Signed `.tar.gz` | N/A | Tier 1 (GA) |
| **Windows** (`10` / `11` / Server 2022) | `x86_64` | `winget` / Scoop / `.zip` | N/A | Tier 2 (Supported) |

---

## Deployment Topologies

### 1. Docker Compose (Local Dev / CI Sidecar)

```yaml
services:
  pulse:
    image: ghcr.io/pulse-kit/pulse:2.4.0
    read_only: true
    security_opt:
      - no-new-privileges:true
    ports:
      - "127.0.0.1:4317:4317" # OTLP gRPC
      - "127.0.0.1:4318:4318" # OTLP HTTP + Web UI + /metrics
    environment:
      PULSE_RETENTION: "72h"
      PULSE_LOG_FORMAT: "json"
    volumes:
      - pulse-data:/var/lib/pulse
    healthcheck:
      test: ["CMD", "/pulse", "doctor", "--healthcheck"]
      interval: 10s
      timeout: 3s
      retries: 3

volumes:
  pulse-data:
```

### 2. GitHub Actions CI Latency Gate

```yaml
- name: Verify API latency budgets
  uses: pulse-kit/setup-pulse@v2
  with:
    version: "2.4.0"
- run: pulse bench --suite checkout --max-p95 15ms --max-errors 0 --ci
```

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

## Health Checks & Self-Observability

Pulse exposes standard SRE endpoints on the HTTP bind port (`:4318` by default):

| Endpoint | Method | Expected Response | Purpose |
| :--- | :---: | :--- | :--- |
| `/healthz` | `GET` | `200 OK` (`{"status":"ok"}`) | Liveness probe (event loop responsive) |
| `/readyz` | `GET` | `200 OK` / `503` | Readiness probe (SQLite WAL writable & ring `< 95%`) |
| `/metrics` | `GET` | Prometheus text (`0.0.4`) | Exports `pulse_spans_ingested_total`, `pulse_dropped_spans_total`, `pulse_flush_duration_seconds` |

---

## Security & Supply-Chain Verification

- **Zero Egress Guarantee:** Compiled without outbound analytics or update-check clients; verifiable via `strace` or network-isolated CI runs.
- **PII / Secret Scrubbing:** `Authorization`, `Cookie`, `Set-Cookie`, and custom `PULSE_REDACT_HEADERS` keys are stripped prior to serialization.
- **Artifact Provenance:** Every release ships with CycloneDX SBOMs (`sbom.cdx.json`) and Sigstore Cosign signatures:

```sh
cosign verify-blob \
  --certificate pulse-v2.4.0-linux-amd64.tar.gz.pem \
  --signature pulse-v2.4.0-linux-amd64.tar.gz.sig \
  --certificate-identity-regexp "https://github.com/pulse-kit/pulse" \
  --certificate-oidc-issuer "https://token.actions.githubusercontent.com" \
  pulse-v2.4.0-linux-amd64.tar.gz
```

- **Vulnerability Disclosure:** Report security issues privately via `SECURITY.md` or GitHub Security Advisories (initial response SLA: `< 48h`).

---

## Release & Maintenance Policy

| Release Line | Status | Security Fixes Until |
| :--- | :--- | :--- |
| **`2.4.x` (Current)** | Active | `2027-06-30` |
| **`2.3.x`** | Security Only | `2026-12-31` |
| **`1.x`** | End of Life | Unsupported |

Licensed under the **MIT License**. See `LICENSE` and `NOTICE` for third-party crate attributions.

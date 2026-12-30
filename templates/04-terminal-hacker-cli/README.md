<!-- Style 04: Terminal & Hacker CLI (Unix / Rust / Go CLI Style) -->

```text
 ██████╗ ██╗   ██╗██╗     ███████╗███████╗
 ██╔══██╗██║   ██║██║     ██╔════╝██╔════╝
 ██████╔╝██║   ██║██║     ███████╗█████╗
 ██╔═══╝ ██║   ██║██║     ╚════██║██╔══╝
 ██║     ╚██████╔╝███████╗███████║███████╗
 ╚═╝      ╚═════╝ ╚══════╝╚══════╝╚══════╝
 local-first OTLP collector & task runner · v2.4.0
```

> Fast, scriptable, zero-daemon local telemetry for developers who live in the terminal.
> Single 6.4 MB static binary. SQLite WAL backend. Pipe-friendly JSON output.

![Pulse CLI Preview](../../assets/preview-terminal.svg)

## Install

```sh
# macOS / Linux (Homebrew)
brew install pulse-kit/tap/pulse

# Rust (Cargo)
cargo install pulse-cli --locked

# Shell script (Linux x86_64 / arm64, macOS arm64)
curl -fsSL https://get.pulse-kit.dev | sh

# Bun / npm
bun add -g @pulse-kit/cli

# Arch Linux (AUR)
paru -S pulse-bin

# Nix Flakes
nix run github:pulse-kit/pulse
```

## Synopsis

```text
pulse [OPTIONS] <COMMAND>
```

| Command | Alias | Purpose |
| :--- | :--- | :--- |
| `pulse init` | `i` | Scaffold `pulse.toml` by auto-detecting project stacks |
| `pulse dev` | `d` | Start tasks + embedded OTLP collector + optional Web UI |
| `pulse trace` | `t` | Tail, filter, diff, or rank captured OpenTelemetry spans |
| `pulse bench` | `b` | Run repeatable latency suites and enforce p95/p99 budgets |
| `pulse export` | `e` | Dump traces as `ndjson`, `otlp`, or Chrome `trace.json` |
| `pulse doctor` | — | Verify ports, SQLite WAL health, and SDK instrumentation |

## Recipes

### 1. Tail slow database queries live & pipe to `jq`

```sh
pulse trace tail --kind db --min-ms 25 --format json \
  | jq -r '[.timestamp, .duration_ms, .attributes["db.statement"]] | @tsv'
```

<details>
<summary>Sample output</summary>

```text
14:02:11.084	48.2	SELECT * FROM inventory WHERE sku = $1 FOR UPDATE
14:02:14.391	31.7	SELECT id, total FROM orders WHERE user_id = $1 ORDER BY created_at DESC
```

</details>

### 2. Diff latency between two Git commits

```sh
pulse bench --tag baseline
git checkout feat/query-cache
pulse bench --tag candidate
pulse trace diff baseline candidate
```

```text
ROUTE                     BASELINE (p95)   CANDIDATE (p95)   DELTA
POST /api/v2/checkout          19.4 ms           11.2 ms     -42.3%  ✓
GET  /api/v2/catalog            6.1 ms            5.9 ms      -3.3%  ✓
POST /api/v2/webhooks           8.8 ms            9.1 ms      +3.4%  ~
```

### 3. CI latency budget gate (non-zero exit on regression)

```sh
pulse bench --suite critical --max-p95 15ms --max-errors 0 --ci
```

## Interactive TUI Keys

When running `pulse dev`, use single-key controls without leaving the terminal:

| Key | Action |
| :--- | :--- |
| <kbd>o</kbd> | Open web waterfall inspector (`http://localhost:4318`) |
| <kbd>f</kbd> | Filter live stream by service name or status code |
| <kbd>s</kbd> | Sort active routes by `p95` duration |
| <kbd>c</kbd> | Flush in-memory ring buffer |
| <kbd>r</kbd> | Restart all managed workspace tasks |
| <kbd>q</kbd> | Graceful shutdown and flush SQLite WAL |

## Flags & Environment

| Flag | Env Variable | Default | Description |
| :--- | :--- | :--- | :--- |
| `--grpc-addr` | `PULSE_GRPC_ADDR` | `127.0.0.1:4317` | OTLP gRPC bind address |
| `--http-addr` | `PULSE_HTTP_ADDR` | `127.0.0.1:4318` | OTLP HTTP & UI bind address |
| `--db` | `PULSE_DB_PATH` | `.pulse/traces.db` | SQLite storage file (`:memory:` for ephemeral) |
| `--retention` | `PULSE_RETENTION` | `7d` | Automatic pruning horizon |
| `--no-color` | `NO_COLOR` | unset | Disable ANSI styling for CI logs |

## Shell Completions

```sh
pulse completions zsh  > "${fpath[1]}/_pulse"
pulse completions bash > /etc/bash_completion.d/pulse
pulse completions fish > ~/.config/fish/completions/pulse.fish
```

## Exit Codes

| Code | Meaning |
| :---: | :--- |
| `0` | Success (all tasks exited cleanly / budgets passed) |
| `1` | Runtime or configuration error |
| `2` | Invalid CLI usage or malformed `pulse.toml` |
| `3` | Latency or error budget regression detected (`pulse bench --ci`) |

---

`PULSE(1)` · MIT License · Source & Issues: `github.com/pulse-kit/pulse`

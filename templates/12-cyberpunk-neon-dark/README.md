<!-- Style 12: Dark-Mode Neon & SVG Wave Banner (Bold Portfolio / Viral GitHub Style) -->

<div align="center">

<img src="../../assets/banner-neon-dark.svg" alt="PULSE — Ultra-Fast Local Telemetry" width="100%">

<br /><br />

[![Version](https://img.shields.io/badge/RELEASE-v2.4.0-22D3EE?style=for-the-badge&labelColor=050816)](#)
[![P99 Speed](https://img.shields.io/badge/P99_INGEST-0.84ms-10B981?style=for-the-badge&labelColor=050816)](#)
[![Built With Rust](https://img.shields.io/badge/CORE-RUST-A855F7?style=for-the-badge&labelColor=050816&logo=rust&logoColor=white)](#)
[![Stars](https://img.shields.io/badge/STARS-4.2K-F59E0B?style=for-the-badge&labelColor=050816&logo=github&logoColor=white)](#)
[![License](https://img.shields.io/badge/LICENSE-MIT-38BDF8?style=for-the-badge&labelColor=050816)](#)

<h3>⚡ Kill slow queries &amp; N+1 waterfalls before you even open a PR ⚡</h3>

<p>
  <a href="#-lightning-quick-start">🚀 Quick Start</a> &nbsp;•&nbsp;
  <a href="#-superpowers">✨ Superpowers</a> &nbsp;•&nbsp;
  <a href="#-live-previews">🎬 Previews</a> &nbsp;•&nbsp;
  <a href="#-tech-stack">🛠️ Tech Stack</a> &nbsp;•&nbsp;
  <a href="#-roadmap">🗺️ Roadmap</a>
</p>

</div>

---

## ✨ Superpowers

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <h3>⚡ 0.84ms Ingest</h3>
      <p>Zero-copy Rust OTLP engine backed by a 16k lock-free ring buffer and SQLite WAL.</p>
    </td>
    <td width="33%" align="center" valign="top">
      <h3>🔥 Live Waterfall</h3>
      <p>Instant browser inspector at <code>localhost:4318</code> with flamegraphs and SQL highlights.</p>
    </td>
    <td width="33%" align="center" valign="top">
      <h3>🎯 CI Gatekeeper</h3>
      <p>Catch latency regressions automatically with <code>pulse bench --max-p95 15ms</code>.</p>
    </td>
  </tr>
</table>

> [!TIP]
> **Works with your existing OpenTelemetry setup!** No vendor lock-in—just point `OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4317` and watch spans light up immediately.

---

## 🎬 Live Previews

<div align="center">

### 🌊 Real-Time Trace Waterfall Studio
<img src="../../assets/preview-dashboard.svg" alt="Pulse Live Dashboard" width="95%">

<br /><br />

### 💻 Zero-Noise Developer Terminal
<img src="../../assets/preview-terminal.svg" alt="Pulse Terminal Preview" width="88%">

</div>

---

## 🚀 Lightning Quick Start

```sh
# 1. Grab the single 6.4 MB binary
brew install pulse-kit/tap/pulse

# 2. Auto-detect your workspace
pulse init

# 3. Launch collector + task runner + live UI
pulse dev --trace --ui
```

> [!IMPORTANT]
> Running on Linux or Windows without Homebrew? Use `cargo install pulse-cli --locked` or `bun add -g @pulse-kit/cli`.

---

## 🛠️ Tech Stack

<div align="center">

![Rust](https://img.shields.io/badge/Rust-050816?style=for-the-badge&logo=rust&logoColor=22D3EE)
![TypeScript](https://img.shields.io/badge/TypeScript-050816?style=for-the-badge&logo=typescript&logoColor=38BDF8)
![React](https://img.shields.io/badge/React-050816?style=for-the-badge&logo=react&logoColor=22D3EE)
![SQLite](https://img.shields.io/badge/SQLite_WAL-050816?style=for-the-badge&logo=sqlite&logoColor=A855F7)
![OpenTelemetry](https://img.shields.io/badge/OpenTelemetry-050816?style=for-the-badge&logo=opentelemetry&logoColor=10B981)

</div>

---

## 🗺️ Roadmap

- [x] ⚡ Sub-millisecond OTLP gRPC & HTTP collector
- [x] 🔥 Interactive waterfall + automatic SQL N+1 alerts
- [x] 🛡️ CI latency budget checks (`pulse bench`)
- [ ] 🧩 VS Code & Neovim inline span latency lenses
- [ ] 🐧 Linux eBPF zero-instrumentation tracing

---

## 🤝 Show Your Support

If **Pulse** saved you from debugging a gnarly N+1 query at 2 AM, drop a ⭐ on the repo and share it with your team!

<div align="center">
  <br />
  <sub>Built with ☕ and Rust · MIT License</sub>
  <br /><br />
  <img src="../../assets/footer-wave-neon.svg" alt="Footer Wave" width="100%">
</div>

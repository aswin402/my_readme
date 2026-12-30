<!-- Style 01: Best-README Classic (Inspired by othneildrew/Best-README-Template) -->
<!-- Improved compatibility of back to top link: https://github.com/othneildrew/Best-README-Template/pull/73 -->
<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
<!--
*** Using Markdown reference-style links keeps the top of the README readable.
*** Swap the bottom reference URLs with live shields.io/github/* URLs when adopting this template.
-->
<div align="center">

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![Build Status][build-shield]][build-url]

</div>

<!-- PROJECT LOGO & HERO -->
<br />
<div align="center">
  <a href="#about-the-project">
    <img src="../../assets/logo-mark.svg" alt="Pulse Logo" width="84" height="84">
  </a>

  <h2 align="center">Pulse</h2>

  <p align="center">
    Local-first developer telemetry, task runner, and live trace inspector in a single binary.
    <br />
    <a href="#usage"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="#about-the-project">View Demo</a>
    &middot;
    <a href="#contributing">Report Bug</a>
    &middot;
    <a href="#roadmap">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->
## About The Project

[![Pulse Dashboard Preview][product-screenshot]](#usage)

Debugging slow endpoints, flaky background jobs, and N+1 queries locally shouldn't require spinning up five Docker containers or paying for cloud observability seats. **Pulse** gives every developer an instant, zero-config trace collector and task runner that starts in under 150ms.

Here's why developers choose Pulse:
* **Zero infrastructure overhead** — Single 6.4 MB binary with embedded SQLite WAL storage and built-in OTLP collector.
* **Sub-millisecond trace capture** — Inspect HTTP spans, SQL queries, cache hits, and queue events live at `localhost:4318`.
* **Built-in slow-query budgets** — Catch latency regressions directly in your terminal before opening a pull request.
* **Polyglot SDKs** — First-class drop-in instrumentation for TypeScript, Rust, Python, and Go services.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

* [![Rust][Rust-badge]][Rust-url]
* [![TypeScript][TypeScript-badge]][TypeScript-url]
* [![React][React-badge]][React-url]
* [![SQLite][SQLite-badge]][SQLite-url]
* [![OpenTelemetry][OTel-badge]][OTel-url]
* [![TailwindCSS][Tailwind-badge]][Tailwind-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
## Getting Started

Follow these steps to get a local copy of Pulse up and running in less than two minutes.

### Prerequisites

Install at least one supported toolchain:
* **Homebrew** (macOS / Linux) or **Cargo** (`1.85+`)
  ```sh
  rustup update stable
  ```
* **Node.js `20+`** or **Bun `1.2+`** (only required if using the TypeScript SDK)
  ```sh
  bun --version
  ```

### Installation

1. Install the Pulse CLI via Homebrew, Cargo, or Bun:
   ```sh
   brew install pulse-kit/tap/pulse
   # or: cargo install pulse-cli
   # or: bun add -g @pulse-kit/cli
   ```
2. Initialize a `pulse.toml` configuration in your repository root:
   ```sh
   pulse init
   ```
3. Add the SDK middleware to your app entrypoint:
   ```ts
   import { pulseMiddleware } from "@pulse-kit/sdk";

   app.use(pulseMiddleware({ service: "checkout-api", slowQueryMs: 25 }));
   ```
4. Launch the local collector, task runner, and live UI:
   ```sh
   pulse dev --trace --ui
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE EXAMPLES -->
## Usage

Run all workspace tasks with live trace correlation enabled:

```sh
pulse dev --trace --ui
```

Inspect the slowest spans from the last 10 minutes right from your terminal:

```sh
pulse trace top --window 10m --sort p95
```

Fail CI automatically if an endpoint exceeds your latency budget:

```sh
pulse bench --suite api --max-p95 15ms --fail-on-regression
```

_For additional recipes, SDK options, and plugin guides, refer to the [Documentation](#getting-started)._

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->
## Roadmap

- [x] Embedded OTLP gRPC & HTTP trace collector
- [x] Live span waterfall & flamegraph web UI
- [x] Automatic N+1 SQL query detector
- [x] CI latency regression gate (`pulse bench`)
- [ ] Distributed multi-machine trace replay
- [ ] IDE Diagnostics Extension
    - [ ] VS Code inline span latency lenses
    - [ ] Neovim LSP telemetry bridge
- [ ] Native eBPF zero-instrumentation mode for Linux

See the [open issues][issues-url] for a full list of proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->
## Contributing

Contributions are what make the open-source community an inspiring place to learn, build, and share. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feat/amazing-feature`)
3. Commit your Changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the Branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

Don't forget to give the project a star! Thanks again!

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
## License

Distributed under the **MIT License**. See `LICENSE` for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->
## Contact

**Your Name** — [@your_handle](https://github.com/your-org) — hello@pulse-kit.dev

Project Link: [https://github.com/your-org/pulse](https://github.com/your-org/pulse)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [othneildrew/Best-README-Template](https://github.com/othneildrew/Best-README-Template) — Classic layout inspiration
* [OpenTelemetry Specification](https://opentelemetry.io/docs/specs/otel/) — Standard span wire format
* [Shields.io](https://shields.io) — Clean dynamic status badges
* [SQLite](https://sqlite.org) — Rock-solid embedded WAL persistence

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- Replace static demo badges with live GitHub URLs:
     https://img.shields.io/github/stars/<USER>/<REPO>.svg?style=for-the-badge -->
[contributors-shield]: https://img.shields.io/badge/Contributors-24-38BDF8?style=for-the-badge&logo=github&logoColor=white
[contributors-url]: #contributing
[forks-shield]: https://img.shields.io/badge/Forks-318-818CF8?style=for-the-badge&logo=git&logoColor=white
[forks-url]: #contributing
[stars-shield]: https://img.shields.io/badge/Stars-4.2k-F59E0B?style=for-the-badge&logo=github&logoColor=white
[stars-url]: #readme-top
[issues-shield]: https://img.shields.io/badge/Issues-12_Open-10B981?style=for-the-badge
[issues-url]: #roadmap
[license-shield]: https://img.shields.io/badge/License-MIT-0F172A?style=for-the-badge
[license-url]: #license
[build-shield]: https://img.shields.io/badge/CI-Passing-22C55E?style=for-the-badge&logo=githubactions&logoColor=white
[build-url]: #usage

[product-screenshot]: ../../assets/preview-dashboard.svg

[Rust-badge]: https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white
[Rust-url]: https://www.rust-lang.org/
[TypeScript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[React-badge]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[SQLite-badge]: https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white
[SQLite-url]: https://www.sqlite.org/
[OTel-badge]: https://img.shields.io/badge/OpenTelemetry-425CC7?style=for-the-badge&logo=opentelemetry&logoColor=white
[OTel-url]: https://opentelemetry.io/
[Tailwind-badge]: https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwind-css&logoColor=38BDF8
[Tailwind-url]: https://tailwindcss.com/

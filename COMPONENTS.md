# Modular README Components (Mix & Match Kit)

Want the **minimalist wordmark** from Style 02, the **2×2 Bento grid** from Style 03, the **Mermaid architecture** from Style 05, and the **clean reference links** from Style 01? Copy and combine any building blocks below to create your own personal house standard.

---

## 1. Theme-Aware Dark / Light Hero Banner

GitHub automatically swaps between dark and light assets based on the viewer's theme preference using native `<picture>` tags:

```html
<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.svg">
    <img alt="Project Name" src="./assets/banner-dark.svg" width="100%">
  </picture>
</div>
```

---

## 2. Badge Strips & Live Shields.io Cheatsheet

Keep reference-style URLs at the very bottom of your `README.md` so the top stays tidy. Replace `<USER>` and `<REPO>` with your real GitHub slug:

```markdown
<!-- Top of README -->
<div align="center">

[![CI][ci-shield]][ci-url]
[![Release][release-shield]][release-url]
[![Stars][stars-shield]][stars-url]
[![License][license-shield]][license-url]

</div>

<!-- Bottom of README -->
[ci-shield]: https://img.shields.io/github/actions/workflow/status/<USER>/<REPO>/ci.yml?style=flat-square&label=CI
[ci-url]: https://github.com/<USER>/<REPO>/actions
[release-shield]: https://img.shields.io/github/v/release/<USER>/<REPO>?style=flat-square
[release-url]: https://github.com/<USER>/<REPO>/releases
[stars-shield]: https://img.shields.io/github/stars/<USER>/<REPO>?style=flat-square
[stars-url]: https://github.com/<USER>/<REPO>/stargazers
[license-shield]: https://img.shields.io/github/license/<USER>/<REPO>?style=flat-square
[license-url]: https://github.com/<USER>/<REPO>/blob/main/LICENSE
```

**Badge Style Selector (`?style=...`):**
- `flat-square` — Clean, modern, sharp corners (best all-rounder)
- `flat` — Classic subtle rounded pills (great for npm/Rust SDKs)
- `for-the-badge` — Bold, tall uppercase blocks (classic `othneildrew` & neon repos)

---

## 3. Horizontal Quick-Nav Bar

```html
<p align="center">
  <a href="#quick-start"><strong>Quick Start</strong></a> &nbsp;&middot;&nbsp;
  <a href="#features"><strong>Features</strong></a> &nbsp;&middot;&nbsp;
  <a href="#architecture"><strong>Architecture</strong></a> &nbsp;&middot;&nbsp;
  <a href="#commands"><strong>Commands</strong></a> &nbsp;&middot;&nbsp;
  <a href="#license"><strong>License</strong></a>
</p>
```

---

## 4. 2×2 Bento Feature Grid

HTML `<table>` cells with `width="50%" valign="top"` render cleanly across desktop and mobile GitHub:

```html
<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Feature One</h3>
      <p>Concise one-sentence outcome explaining why this saves the user time.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Feature Two</h3>
      <p>Concrete metric or technical guarantee instead of vague marketing copy.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Feature Three</h3>
      <p>Clear developer ergonomics or zero-config default behavior.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Feature Four</h3>
      <p>Extensibility, portability, or CI/CD integration story.</p>
    </td>
  </tr>
</table>
```

---

## 5. Native GitHub Alerts

GitHub renders these five alert styles natively with colored borders and icons:

```markdown
> [!NOTE]
> Useful context that readers should know, even when skimming.

> [!TIP]
> Helpful shortcut or optional power-user trick.

> [!IMPORTANT]
> Crucial requirement or architectural invariant.

> [!WARNING]
> Breaking change, pitfall, or performance caveat.

> [!CAUTION]
> Security risk or irreversible destructive action.
```

---

## 6. Collapsible Progressive-Disclosure Drawers

Keep your README above-the-fold scannable by tucking long config files, OS install matrices, or FAQs into `<details>`:

````markdown
<details>
  <summary><strong>Configuration Reference (<code>config.toml</code>)</strong></summary>
  <br />

```toml
[app]
port = 8080
log_level = "info"
```

</details>
````

---

## 7. Compact Mermaid Architecture Block

````markdown
```mermaid
flowchart LR
    Client["Client"] --> API["API Server"]
    API --> Cache[("Cache")]
    API --> DB[("Database")]
```
````

---

## 8. Commands & Keybindings Table

```markdown
| Command | Purpose |
| :--- | :--- |
| `bun run dev` | Start local development server |
| `bun test` | Run unit and integration test suite |
| `bun run build` | Compile production bundle |
```

Use `<kbd>` for keyboard shortcuts: <kbd>Ctrl</kbd>+<kbd>K</kbd> · <kbd>o</kbd> · <kbd>q</kbd>.

---

## 9. Back-to-Top Anchor & Transparent-Top Illustrated Kurohi Footers

Place `<a id="readme-top"></a>` on line 1 of your README, then finish with either adaptive transparent-top Japanese Neo-Traditional PNG footer:

```html
<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- Option A: Illustrated Ukiyo-e & Seigaiha Rising Waves -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/footer-kurohi-waves-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/footer-kurohi-waves-light.png">
  <img alt="Kurohi Ukiyo-e Waves Footer" src="./assets/footer-kurohi-waves-dark.png" width="100%">
</picture>

<!-- Option B: Illustrated Sumi-e Ink Waves & Vermilion 黒火 Seal -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/footer-kurohi-sumie-seal-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/footer-kurohi-sumie-seal-light.png">
  <img alt="Kurohi Sumi-e Seal Footer" src="./assets/footer-kurohi-sumie-seal-dark.png" width="100%">
</picture>
```

---

Back to the [**Master Style Gallery**](./README.md).

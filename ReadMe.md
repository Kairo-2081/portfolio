<div align="center">

<img src="./.github/assets/readme/portfolio-logo.svg" alt="RM monogram" width="88" />

# Portfolio

**Raian Rashid Mayel: CSE student at BUET and full-stack developer.**

A single static page with no build step: a hero, selected work, about, skills,
teaching and contact. Dark by default, with a light theme one click away.

![HTML](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-no%20framework-e34f26?logo=html5&logoColor=white)
![Build](https://img.shields.io/badge/build%20step-none-555555)
![Theme](https://img.shields.io/badge/theme-dark%20%2B%20light-c9a46a)
![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222?logo=github)

[Screens](#screens) · [Sections](#sections) · [How it works](#how-it-works) · [Run locally](#run-locally) · [Deploy](#deploy-on-github-pages)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-hero.jpg" />
<img src="./.github/assets/readme/portfolio-hero-light.jpg" alt="Portfolio hero: the name in large Bodoni type, a one-line introduction, three buttons and a panel listing what is being built, studied and taught" width="900" />
</picture>

</div>

## At a glance

| | |
| --- | --- |
| **What it is** | A one-page personal portfolio: the page is `index.html`, with fonts in `fonts/` and the LiveNiro walkthrough recordings in `assets/liveniro/` |
| **Sections** | Work, About, Skills, Teaching, Contact |
| **Work shown** | LiveNiro and DineNiro as featured cards; ShopNiro, GoCart, CSB 2.0, BookVerse and Bounce Classic in a list, each linking to its repository |
| **LiveNiro walkthrough** | The LiveNiro card opens a panel with four recorded demo steps, a description, View on GitHub, and a Run live button that shows whether the Run live server is online |
| **Theme** | Dark (midnight and brass) by default; the toggle in the top bar switches to light and remembers the choice |
| **Fonts** | Bodoni Moda for display and Manrope for text, self-hosted under the SIL Open Font License |
| **JavaScript** | Theme toggle, local-time clock for Dhaka, copy-email button and the walkthrough panel |
| **Dependencies** | None to install; open the file |

## Screens

These are real captures of `index.html` rendered in Chromium at 1600 px wide, in dark and light, with the self-hosted fonts.

<table>
<tr>
<td colspan="2" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-work.jpg" />
<img src="./.github/assets/readme/portfolio-work-light.jpg" alt="Work section with LiveNiro and DineNiro as featured cards above a list of five more projects" width="100%" />
</picture>
<p><b>Work.</b> LiveNiro and DineNiro featured, then five more projects.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-walkthrough.jpg" />
<img src="./.github/assets/readme/portfolio-walkthrough-light.jpg" alt="LiveNiro walkthrough panel: four numbered demo steps beside a recording, a description, and View on GitHub and Run live buttons" width="100%" />
</picture>
<p><b>LiveNiro walkthrough.</b> Opens from the LiveNiro card: recorded demo steps, a description, View on GitHub and Run live with its online status.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-about.jpg" />
<img src="./.github/assets/readme/portfolio-about-light.jpg" alt="About section with an introduction beside experience, education and recognition" width="100%" />
</picture>
<p><b>About.</b> The introduction stays in view beside experience, education and recognition.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-skills.jpg" />
<img src="./.github/assets/readme/portfolio-skills-light.jpg" alt="Skills section grouped into languages, frontend and desktop, backend and data, payments and email, AI and testing, and ship and run" width="100%" />
</picture>
<p><b>Skills.</b> Six groups, from languages to shipping.</p>
</td>
</tr>
</table>

### On a phone

Captured at 390 x 844. The top bar keeps the name and theme toggle, and the featured cards stack.

<table>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-mobile-hero.jpg" />
<img src="./.github/assets/readme/portfolio-mobile-hero-light.jpg" alt="Mobile view of the hero" width="100%" />
</picture>
<p><b>Hero.</b></p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-mobile-work.jpg" />
<img src="./.github/assets/readme/portfolio-mobile-work-light.jpg" alt="Mobile view of the work list" width="100%" />
</picture>
<p><b>Work.</b></p>
</td>
</tr>
</table>

## Sections

| Section | What is in it |
| --- | --- |
| Hero | Name, a one-line introduction, buttons for work, GitHub and email, and a panel: building, studying, teaching, based in (with Dhaka time) |
| Work | LiveNiro and DineNiro as featured cards, then ShopNiro, GoCart, CSB 2.0, BookVerse and Bounce Classic; LiveNiro opens its walkthrough |
| About | Introduction, experience, education and recognition |
| Skills | Languages, frontend and desktop, backend and data, payments and email, AI and testing, ship and run |
| Teaching | Three-plus years of mentoring: mathematics, physics, chemistry, general science and computer science |
| Contact | Email with a copy button, GitHub and LinkedIn |

## How it works

```mermaid
flowchart LR
    B[Browser opens index.html] --> F[Self-hosted fonts in fonts/]
    B --> T{Saved theme}
    T -- none or dark --> D[Midnight and brass]
    T -- light --> L[Ivory and dark brass]
    B --> J[Inline script]
    J --> G[Theme toggle, saved in localStorage]
    J --> C[Clock, Asia/Dhaka, every 30 s]
    J --> M[Copy email button]
    J --> W[LiveNiro walkthrough panel]
    W --> V[Recordings in assets/liveniro/, loaded on open]
    W --> S[Run live status from shields.io]
```

All styling is in one `<style>` block and driven by CSS variables (`--bg`, `--ink`, `--accent`, `--live` and friends), so the light theme is a second set of values for the same names. The walkthrough is a native `<dialog>`: Esc or a click outside closes it, and `#liveniro` in the address opens it directly. The Run live button reads the status shields.io reports for the Run live server's health check: green when online, grey and disabled when offline, and a neutral outline if the status can't be read. There is no framework and no build.

## Run locally

Open `index.html` in a browser. The fonts are in the repository, so the page looks the same offline; only the Run live status check needs a connection.

## Deploy on GitHub Pages

1. Push this folder to a repository named `portfolio` (or `RM-81.github.io` for the root URL).
2. In the repository, go to Settings → Pages.
3. Set the source to the `main` branch and the `/ (root)` folder, then save.
4. The site goes live at `https://<account>.github.io/portfolio/` within a minute or two (the root address if the repository is named `<account>.github.io`).

## Project layout

```text
.
├── index.html          the site: markup, styles and script
├── favicon.svg
├── fonts/              Bodoni Moda and Manrope (woff2) and their licence, OFL.txt
├── assets/liveniro/    walkthrough recordings (MP4) and their poster frames
└── README.md
```

## Status

Live content as of the last commit. The projects listed under Work are kept in sync with the repositories they link to.

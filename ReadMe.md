<div align="center">

<img src="./.github/assets/readme/portfolio-logo.svg" alt="RM monogram" width="88" />

# Portfolio

**Raian Rashid Mayel: CSE student at BUET and full-stack developer.**

A single static page with no build step: a short introduction, selected work,
experience, education, recognition, stack and contact, in one calm column.
Dark by default, with a light theme one click away.

![HTML](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-no%20framework-e34f26?logo=html5&logoColor=white)
![Build](https://img.shields.io/badge/build%20step-none-555555)
![Theme](https://img.shields.io/badge/theme-dark%20%2B%20light-c9a46a)
![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222?logo=github)

[Screens](#screens) · [Sections](#sections) · [How it works](#how-it-works) · [Run locally](#run-locally) · [Deploy](#deploy-on-github-pages)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-hero.jpg" />
<img src="./.github/assets/readme/portfolio-hero-light.jpg" alt="Top of the portfolio: a round portrait beside the name in Bodoni type, the role and availability, a two-paragraph introduction, email, GitHub and LinkedIn buttons, and three stats" width="900" />
</picture>

</div>

## At a glance

| | |
| --- | --- |
| **What it is** | A one-page personal portfolio: the page is `index.html`, with fonts in `fonts/` and walkthrough media in `assets/` |
| **Sections** | Introduction, Work, Experience, Education, Recognition, Stack, Contact |
| **Work shown** | LiveNiro, DineNiro, ShopNiro, CSB 2.0, BookVerse and Bounce Classic, each with its logo, a screenshot that plays a short clip on hover (or while in view on a phone), a one-line summary, tags and a Live badge where the app is hosted |
| **Highlights** | Projects and organisations in the intro sit in name chips (with the project logo where there is one, and clicking a project chip opens its walkthrough); technologies are highlighted in green and key details in brass, in the Work list and in every walkthrough |
| **Walkthroughs** | Every project opens a panel with four or five demo steps (recordings or screenshots), a description, View on GitHub and a live button: Run live with its online status for LiveNiro, BookVerse and Bounce Classic, and the hosted app for DineNiro, ShopNiro and CSB 2.0 |
| **Theme** | Dark (warm midnight and brass) by default, with paper grain, soft brass glows and a vignette; the toggle in the top bar switches to a warm paper light theme and remembers the choice |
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
<img src="./.github/assets/readme/portfolio-work-light.jpg" alt="Work list: six projects, each with a screenshot, name, one-line summary, tags and year, with Live badges on DineNiro, ShopNiro and CSB 2.0" width="100%" />
</picture>
<p><b>Work.</b> Six projects with screenshots; hovering one shows View walkthrough.</p>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-walkthrough.jpg" />
<img src="./.github/assets/readme/portfolio-walkthrough-light.jpg" alt="LiveNiro walkthrough panel: four numbered demo steps beside a recording, a description, and View on GitHub and Run live buttons" width="100%" />
</picture>
<p><b>Project walkthrough.</b> Pressing any project opens one: demo steps, a description, View on GitHub and a live button. LiveNiro is shown.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-experience.jpg" />
<img src="./.github/assets/readme/portfolio-experience-light.jpg" alt="Experience and education as timelines with descriptions and key points, then recognition grouped by university and olympiads" width="100%" />
</picture>
<p><b>Experience.</b> Dates on the left, each role on the right, with current roles marked.</p>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-contact.jpg" />
<img src="./.github/assets/readme/portfolio-contact-light.jpg" alt="Stack in four columns of tools with their icons, then the contact panel with the email address and Copy email, GitHub and LinkedIn buttons" width="100%" />
</picture>
<p><b>Stack and contact.</b> Four columns of tools with their icons, then the contact panel.</p>
</td>
</tr>
</table>

### On a phone

Captured at 390 x 844. The portrait sits beside the name, the stats stay in three columns, and each project's screenshot moves above its text.

<table>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme/portfolio-mobile-hero.jpg" />
<img src="./.github/assets/readme/portfolio-mobile-hero-light.jpg" alt="Mobile view of the introduction" width="100%" />
</picture>
<p><b>Introduction.</b></p>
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
| Introduction | Portrait, name, role, availability and Dhaka time, two short paragraphs, email, GitHub and LinkedIn, and three stats |
| Work | LiveNiro, DineNiro, ShopNiro, CSB 2.0, BookVerse and Bounce Classic; each opens its walkthrough |
| Experience | A timeline of Achieve EdTech, private tutoring, a computer science course for a UCLA student and peer tutoring at Barishal Cadet College, each with a description and key points |
| Education | BUET with its grand finals, and HSC and SSC at Barishal Cadet College with board positions and roles |
| Recognition | Grouped into University and Olympiads, with eight earlier results behind a "Show 8 earlier results" toggle |
| Stack | Languages, frontend, backend, and ship and run, each tool with its icon ([Simple Icons](https://simpleicons.org), CC0) |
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
    J --> W[Project walkthrough panel]
    W --> P[Project data in a JSON block]
    W --> V[Media in assets/, loaded per step]
    W --> S[Run live status from shields.io]
```

All styling is in one `<style>` block and driven by CSS variables (`--bg`, `--ink`, `--accent`, `--live` and friends), so the light theme is a second set of values for the same names. The walkthrough is one native `<dialog>` filled from a JSON block of project data, so adding a project means adding an entry, its media and `data-open` on its card. Esc or a click outside closes it, and a project's slug in the address (`#liveniro`, `#dineniro`, `#shopniro`, `#csb`, `#bookverse`, `#bounce`) opens it directly. For projects on Run live, the button reads the status shields.io reports for the server's health check: green when online, grey and disabled when offline, and a green outline if the status can't be read. Hosted apps on Render always stay green, with a note that a sleeping app can take a minute to wake. There is no framework and no build.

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
├── assets/portrait.jpg  the portrait at the top of the page
├── assets/logos/       small project logos used in chips and the Work list
├── assets/previews/    7–13 second clips that play in the Work thumbnails
├── assets/liveniro/    LiveNiro walkthrough recordings (MP4) and poster frames
├── assets/projects/    walkthrough media for the other six projects
└── README.md
```

## Status

Live content as of the last commit. The projects listed under Work are kept in sync with the repositories they link to.

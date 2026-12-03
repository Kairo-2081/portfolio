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
![License](https://img.shields.io/badge/license-MIT-c9a46a)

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
| **Sections** | Introduction, Work, Writing, Experience, Education, Recognition, Stack, Contact |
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
| Writing | The CASCADE blog series as a numbered list of parts with read times, plus links to the blog, the Bangla edition and the web notebook |
| Experience | A timeline of Achieve EdTech, private tutoring, a computer science course for a UCLA student and peer tutoring at Barishal Cadet College, each with a description and key points |
| Education | BUET with its grand finals, and HSC and SSC at Barishal Cadet College with board positions and roles |
| Recognition | Grouped into University and Olympiads, with eight earlier results behind a "Show 8 earlier results" toggle |
| Stack | Languages, frontend, backend, and ship and run, each tool with its icon ([Simple Icons](https://simpleicons.org), CC0) |
| Contact | Email with a copy button, GitHub and LinkedIn |
| Blog (`blog/`) | Separate static pages: the five-part CASCADE series on space debris removal, linked from the top bar and the MechaThon card. A full Bangla edition, diagrams included, lives under `blog/bn/`, and every page links to its counterpart in the other language |
| Notebook (`notebook/`) | The CASCADE marimo notebook exported to run in the browser (Python via WebAssembly, no install), with sliders for every calculation and light and dark themes. Exported from `cascade.py` in [Space-Debris-Removal-System](https://github.com/Kairo-2081/Space-Debris-Removal-System) with `marimo export html-wasm --mode run --show-code --single-file --execute` |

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
    W --> S[Run live status: the launcher first, shields.io as fallback]
```

All styling is in one `<style>` block and driven by CSS variables (`--bg`, `--ink`, `--accent`, `--live` and friends), so the light theme is a second set of values for the same names. The walkthrough is one native `<dialog>` filled from a JSON block of project data, so adding a project means adding an entry, its media and `data-open` on its card. Esc or a click outside closes it, and a project's slug in the address (`#liveniro`, `#dineniro`, `#shopniro`, `#csb`, `#bookverse`, `#bounce`) opens it directly. For projects on Run live, the visitor's own browser asks the launcher's `/healthz` on the host PC, whatever device it runs on, and falls back to shields.io if that fails. It checks when the panel opens, every 30 seconds while it stays open, when the tab comes back into view, and once more when the button is pressed, so a visitor is never sent to a PC that has just gone off. Green means online, grey and disabled means offline, and a green outline means the status can't be read. Hosted apps on Render always stay green, with a note that a sleeping app can take a minute to wake. There is no framework and no build. The blog pages under `blog/` are plain HTML too: they share `blog/blog.css`, which repeats the site's colour tokens and fonts, and `blog/blog.js` for the theme toggle.

## Run locally

Open `index.html` in a browser. The fonts are in the repository, so the page looks the same offline; only the Run live status check needs a connection.

## Deploy on GitHub Pages

1. Push this folder to a repository named `portfolio` (or `<account>.github.io` for the root URL).
2. In the repository, go to Settings → Pages.
3. Set the source to the `main` branch and the `/ (root)` folder, then save.
4. The site goes live at `https://<account>.github.io/portfolio/` within a minute or two (the root address if the repository is named `<account>.github.io`).

## Use it for your own portfolio

The code is MIT licensed, so you can copy the whole site and make it yours. The text, photo, logos and recordings in it are about me, so replace all of them.

### 1. Copy it

Fork this repository, or download it and push it to a new repository of your own. Then follow [Deploy on GitHub Pages](#deploy-on-github-pages).

### 2. Replace the content in `index.html`

Everything lives in one file. Work through it top to bottom:

| Where | What to change |
| --- | --- |
| `<head>` | `<title>`, the `description` and `og:` tags |
| Top bar, `.mark` | The short name shown top left (mine is "Kairo") |
| Intro, `section.intro` | Your photo (`assets/portrait.jpg`, square, about 320 px), name, role, the bio paragraphs, the Email, GitHub and LinkedIn links, and the three numbers in `dl.stats` |
| Clock | The `timeZone` in the script (mine is `Asia/Dhaka`) |
| Work, `ul.work` | One `<li>` per project; see [Projects](#3-add-your-projects) |
| Experience, Education | One `<li>` per entry in each `ol.cv`: dates on the left, title, organisation and a paragraph on the right. Add `<span class="cur"><i></i>Current</span>` under the dates for a current role |
| Recognition | Your two biggest results as the cards in `.wins`, the rest as rows in `ul.aw`, and older ones inside `details.more` |
| Writing | One `<li>` per post inside `.writing ol`; the part numbers come from a CSS counter |
| Stack | One `<li>` per tool; see [Stack icons](#stack-icons) |
| Contact and footer | Your email address (it appears twice in the Contact section), links, name and city |

### 3. Add your projects

Each project needs a card in the Work list and an entry in the `project-data` JSON block near the end of the file. The two are joined by a short slug, here `myapp`.

**The card:**

```html
<li><a class="w" href="https://github.com/you/myapp" data-open="myapp" aria-haspopup="dialog">
  <span class="w-img"><img src="assets/projects/myapp/home.jpg" alt="" loading="lazy"><video muted loop playsinline preload="none" data-src="assets/previews/myapp.mp4" aria-hidden="true" tabindex="-1"></video></span>
  <span class="w-body">…name, year, one line and tags; copy them from an existing card…</span>
</a></li>
```

**The walkthrough entry:**

```json
"myapp": {
  "kind": "Web app",
  "title": "MyApp",
  "tag": "One short line under the title.",
  "github": "https://github.com/you/myapp",
  "live": { "type": "web", "url": "https://myapp.example.com", "label": "Open live app" },
  "paras": ["What it is and who it's for. Mark a key detail like [[this]] and a technology like {{PostgreSQL}}."],
  "features": [["Feature name.", "One sentence on what it does."]],
  "steps": [
    ["assets/projects/myapp/home", "image", "Home", "What this screen shows."],
    ["assets/projects/myapp/tour", "video", "A tour", "What the recording shows."]
  ]
}
```

- **`live.type`:** `web` for a hosted app, `none` if it isn't deployed, and `runlive` if a [LiveNiro](https://github.com/Kairo-2081/LiveNiro) launcher serves it. For `runlive`, also give `what`, the app's name shown in the status line, and set `HEALTH` in the script to your launcher's `/healthz` address.
- **`steps`:** each step is a path without an extension. `image` loads `.jpg`. `video` loads `.mp4`, with the `.jpg` of the same name as its poster frame.
- **Highlights:** in `paras` and in the second half of each feature, `[[text]]` turns gold and `{{text}}` turns green.

**The hover clip.** Make one short, silent clip per project from any recording:

```sh
ffmpeg -t 30 -i recording.mp4 -vf "setpts=PTS/3,scale=640:400:force_original_aspect_ratio=increase,crop=640:400:0:0,fps=24" \
  -an -c:v libx264 -preset veryfast -crf 30 -pix_fmt yuv420p -movflags +faststart assets/previews/myapp.mp4
```

This keeps the first 30 seconds at 3× speed, so the clip runs about 10 seconds. If a project has no recording, leave out the `<video>` and the card shows its screenshot.

### Stack icons

The icons are an inline SVG sprite at the top of the Stack section, one `<symbol id="i-name">` per tool. Paths come from [Simple Icons](https://simpleicons.org) (CC0). A list item looks like this:

```html
<li style="--c:#3178C6"><svg aria-hidden="true"><use href="#i-typescript"/></svg>TypeScript</li>
```

`--c` is the brand colour shown on hover. Leave it out for black or white brands.

### 4. Make it look like yours

The colours are CSS variables at the top of the `<style>` block: one set for dark (`:root`) and one for light (`:root[data-theme="light"]`). Change `--accent` to recolour every gold detail. The fonts are in `fonts/` and named in `--font` and `--display`.

### 5. Remove my files

Delete `assets/portrait.jpg` and everything in `assets/projects/`, `assets/liveniro/`, `assets/previews/` and `assets/logos/` that you didn't replace, and the screenshots in `.github/assets/readme/`.

## Project layout

```text
.
├── index.html          the site: markup, styles and script
├── blog/               the blog: index.html, one folder per post, bn/ (Bangla edition), shared blog.css and blog.js, images/
├── favicon.svg
├── fonts/              Bodoni Moda and Manrope (woff2) and their licence, OFL.txt
├── assets/portrait.jpg  the portrait at the top of the page
├── assets/logos/       small project logos used in chips and the Work list
├── assets/previews/    7–13 second clips that play in the Work thumbnails
├── assets/liveniro/    LiveNiro walkthrough recordings (MP4) and poster frames
├── assets/projects/    walkthrough media for the other five projects
├── LICENSE             MIT
└── README.md
```

## Status

Live content as of the last commit. The projects listed under Work are kept in sync with the repositories they link to.

## License

The code is under the [MIT License](LICENSE). The fonts in `fonts/` are under the SIL Open Font License (`fonts/OFL.txt`), and the Stack icons come from Simple Icons under CC0.

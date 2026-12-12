# Noor & Elsewhere

An independent editorial journal — the world, through a different lens. Travel, hotels, culture, places. Built with [Hugo](https://gohugo.io), deployed to GitHub Pages.

**Live site:** https://pentestqual.github.io/noor-and-elsewhere/

## How publishing works

Every change pushed to `main` is built and published automatically (about 1–2 minutes). You can also edit files right here on GitHub in the browser — every save publishes. Files with `draft: true` stay unpublished until that line is changed to `false`.

## Adding entries — the easy way

The site has a built-in **New entry** composer (the button in the top right, plus "Add a story" / "Add a guide" buttons in each section). Fill in the form and it opens GitHub with the article file ready — review and commit, and it's published ~2 minutes later.

> This is the POC version: anyone can use the composer. Later, move it behind a sign-in page.

## Adding entries — with files

Entries live in two folders:

- `content/stories/` — personal travel stories
- `content/guides/` — destination guides and suggestions

Create `content/stories/your-title.md` with this front matter:

```yaml
---
title: "Your headline"
date: 2026-12-12
description: "One line shown under the title and in share previews."
cover: /images/covers/default.svg   # optional; pick from static/images/covers/
destinations: ["Japan"]              # each place gets its own page under /destinations/
tags: ["food"]
draft: false                         # true = not published
---
```

Write in Markdown (`##` for headings, `>` for quotes, `-` for lists). Add photos to `static/images/` and insert them with:

```
{{< img "/images/my-photo.jpg" "Alt text" "Optional caption" >}}
```

## Editing the site

- **Introduction** — `content/introduction.md` (photo: replace `static/images/profile.svg`)
- **Destination descriptions** — `content/destinations/japan/_index.md` (create one per destination)
- **Brand name, tagline, topics line** — `hugo.toml` (`title`, `params.heroLine1`, `params.heroLine2`, `params.heroSub`, `params.topics`)
- **Colors and fonts** — pastel beige design tokens (`--bg-primary`, `--bg-surface`, `--accent-primary`, `--accent-secondary`, …) at the top of `static/css/main.css`
- **Cover art** — replace the SVG posters in `static/images/covers/` with real photos (same filenames, or update each entry's `cover` field)

## Local preview (optional)

```sh
pkg install hugo
hugo server -D
# open http://localhost:1313/noor-and-elsewhere/
```

## Moving the site later

- **Custom domain** (e.g. `noorandelsewhere.com`): change `baseURL` in `hugo.toml`, add the domain in the repo's Settings → Pages, add a `CNAME` record at the registrar.
- **Transfer to another GitHub account**: repo Settings → General → Danger Zone → Transfer ownership. Publishing keeps working.

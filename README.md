# The Wandering Journal

A personal travel blog built with [Hugo](https://gohugo.io), deployed to GitHub Pages.

**Live site:** https://pentestqual.github.io/wandering-journal/

## How publishing works

Every change pushed to `main` is built and published automatically (about 1–2 minutes). You can also edit files right here on GitHub in the browser — every save publishes. Files with `draft: true` in the front matter stay private until you flip them to `false`.

## Writing a new entry

1. Create a file `content/posts/your-title.md` (or copy `content/posts/sample-entry-kyoto.md` and rewrite it).
2. Fill in the front matter at the top:

```yaml
---
title: "Your headline"
date: 2026-12-12
description: "One line shown under the title and in search results."
cover: /images/covers/default.svg   # optional; default is used if omitted
destinations: ["Japan"]              # each place gets its own page under /destinations/
tags: ["food"]
draft: false                         # true = not published
---
```

3. Write the entry in Markdown (`##` for headings, `>` for quotes, `-` for lists).
4. Add photos to `static/images/` and insert them with:
   `{{</* img "/images/my-photo.jpg" "Alt text" "Optional caption" */>}}`
5. Commit and push — done.

## Editing the site

- **Bio / About page** — `content/about.md` (photo: replace `static/images/profile.svg`)
- **Destination descriptions** — `content/destinations/japan/_index.md` (create one per destination)
- **Blog name, tagline, hero text** — `hugo.toml` (`title`, `params.heroTitle`, `params.heroSub`)
- **Colors and fonts** — CSS variables at the top of `static/css/main.css`

## Local preview (optional)

```sh
pkg install hugo
hugo server -D
# open http://localhost:1313/wandering-journal/
```

## Moving the site later

- **Custom domain** (e.g. `thewanderingjournal.com`): change `baseURL` in `hugo.toml`, add the domain in the repo's Settings → Pages, and add a `CNAME` record at the domain registrar.
- **Transfer to another GitHub account**: in the repo's Settings → General → Danger Zone, transfer ownership. Publishing keeps working unchanged.

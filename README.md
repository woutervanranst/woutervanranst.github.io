# wouteronarchitecture.github.io

The source of [wouteronarchitecture.com](https://wouteronarchitecture.com), built with [Astro](https://astro.build). A push to `main` publishes it through GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # to dist/
```

## Write a post

Add `src/content/posts/YYYY-MM-DD-my-post.md` and put its images in `public/assets/posts/my-post/`:

```yaml
---
title: 'My post'                      # <s>…</s> strikes a word through
subtitle: 'One sentence about it.'
date: 2026-12-23 12:00:00 +0100       # in the future: it waits for the first build after this date
permalink: /my-post/                  # never change this once it is published
topic: net                            # net, architecture, people, projects or ideas
lang: nl                              # only for a Dutch post
---
```

A code block marked `mermaid` becomes a diagram. `seo_title` and `description` are optional and replace the title and subtitle in search results.

## Where things are

- `src/pages`: home, posts, about, 404, feed and sitemap
- `src/layouts/Sheet.astro`: the white sheet that articles and About share
- `src/lib/mark.ts`: the drawing from V.1 to V.674
- `src/lib/site.ts`: name, links, slogan and topics

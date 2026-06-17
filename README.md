# Blog

Personal technical blog built with [Astro](https://astro.build), deployed to Cloudflare Pages.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # preview the build locally
```

## Customize

Open **`src/config.ts`** and fill in your name, blog name, tagline, GitHub, and LinkedIn URLs. That's the only file you need to touch for site-wide identity. Also update `astro.config.mjs` and `public/robots.txt` with your actual `pages.dev` URL.

## Writing a new post

1. Create a Markdown or MDX file in `src/content/posts/`:
   ```
   src/content/posts/your-post-slug.md
   ```
   The filename becomes the URL: `/blog/your-post-slug`

2. Add frontmatter at the top:
   ```yaml
   ---
   title: "Your Post Title"
   description: "One sentence description for SEO and post cards."
   pubDate: 2026-06-23
   tags: ["tag-one", "tag-two"]
   draft: false
   # updatedDate: 2026-07-01   (optional)
   # heroImage: "/images/your-image.png"  (optional, add image to public/images/)
   ---
   ```

3. Write the body in Markdown below the frontmatter. MDX files (`.mdx`) can also import Astro components.

4. Set `draft: true` to hide a post from all listings without deleting it.

## Folder structure

```
src/
├── config.ts          ← site-wide name, author, links
├── content.config.ts  ← content collection schema (frontmatter types)
├── content/
│   └── posts/         ← DROP YOUR POSTS HERE (.md or .mdx)
├── data/
│   └── projects.ts    ← edit to add your projects
├── pages/
│   ├── index.astro    ← home (recent posts + bio)
│   ├── about.astro    ← about page
│   ├── projects.astro ← projects page
│   ├── rss.xml.ts     ← RSS feed at /rss.xml
│   ├── blog/
│   │   ├── index.astro       ← /blog (all posts)
│   │   └── [...slug].astro   ← /blog/[slug] (single post)
│   └── tags/
│       ├── index.astro       ← /tags (all tags)
│       └── [tag].astro       ← /tags/[tag] (posts by tag)
├── layouts/
│   └── BaseLayout.astro  ← HTML shell, SEO, OG tags, copy button
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── ThemeToggle.astro
│   └── PostCard.astro
├── styles/
│   └── global.css        ← all CSS, CSS custom properties for theming
└── utils/
    └── content.ts        ← readingTime(), formatDate()
public/
├── favicon.svg
├── robots.txt
└── images/               ← put hero images here
```

## Deploy to Cloudflare Pages

1. Push this repo to GitHub.
2. In Cloudflare Pages → Create a project → Connect to Git → select the repo.
3. Set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** 18 or 20 (set in Environment variables: `NODE_VERSION = 20`)
4. Deploy. Every push to `main` triggers a new build automatically.

The site is fully static — no server, no functions needed. Cloudflare Pages free tier handles it fine.

## Features

- Light/dark mode with system preference detection and manual toggle
- Syntax highlighting via Shiki (`github-dark` theme) with copy-to-clipboard buttons
- RSS feed at `/rss.xml`
- Sitemap at `/sitemap-index.xml`
- Reading time estimates
- Tag pages at `/tags` and `/tags/[tag]`
- Previous/next post navigation
- Open Graph + Twitter card meta tags
- Canonical URLs

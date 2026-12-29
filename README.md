# Vikash Chandra — Academic Website

A responsive, zero-dependency static academic portfolio hosted on **GitHub Pages** (`https://vkshchndra.github.io/vikashchandra/`), configured for **Google Search indexing**.

## Folder Structure

```text
vikash-chandra-website/
├── index.html          # Main academic portfolio page (Request CV modal, SEO & Schema.org)
├── styles.css          # Light/dark editorial theme + 5 accent color options
├── script.js           # Theme toggle, accent picker, publication filter/search, modals
├── robots.txt          # Crawler instructions pointing to sitemap.xml
├── sitemap.xml         # XML sitemap for Google Search Console
├── .nojekyll           # Ensures GitHub Pages serves all files as-is
├── assets/
│   └── profile.jpg     # Portrait photo (CV is request-only, not hosted publicly)
└── README.md
```

## Live Site & Google Search Console

1. Live URL: **`https://vkshchndra.github.io/vikashchandra/`**
2. In **Google Search Console** (`https://search.google.com/search-console`), add property → **URL prefix** → `https://vkshchndra.github.io/vikashchandra/`.
3. Verify using the **HTML tag** inside `<head>` of `index.html`, submit `sitemap.xml`, and click **Request Indexing**.
4. Set **Homepage** on your **Google Scholar** profile to `https://vkshchndra.github.io/vikashchandra/`.

## Adding a Custom Domain Later

Once you buy `vikashchandra.in` and configure DNS (`CNAME` `www` → `vkshchndra.github.io`, plus the four `A` records on `@` → `185.199.108.153`–`185.199.111.153`), add `www.vikashchandra.in` under **Settings → Pages → Custom domain** and update the SEO URLs.

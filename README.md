# Vikash Chandra — Academic Website

A responsive, zero-dependency static academic portfolio hosted on **GitHub Pages** (`vkshchndra/vikashchandra`), configured for the custom domain **`https://www.vikashchandra.in/`** and **Google Search indexing**.

## Folder Structure

```text
vikash-chandra-website/
├── index.html          # Main academic portfolio page (Request CV modal, SEO & Schema.org)
├── styles.css          # Light/dark editorial theme + 5 accent color options
├── script.js           # Theme toggle, accent picker, publication filter/search, modals
├── CNAME               # Custom domain for GitHub Pages (www.vikashchandra.in)
├── robots.txt          # Crawler instructions pointing to sitemap.xml
├── sitemap.xml         # XML sitemap for Google Search Console
├── .nojekyll           # Ensures GitHub Pages serves all files as-is
├── assets/
│   └── profile.jpg     # Portrait photo (CV is request-only, not hosted publicly)
└── README.md
```

## Connect Custom Domain (`https://www.vikashchandra.in/`)

1. Make sure you own **`vikashchandra.in`** at a domain registrar (e.g., GoDaddy, Hostinger, Namecheap, BigRock, Cloudflare).
2. In your registrar's **DNS settings**, remove any old parking records for `@` / `www`, then add:
   - **CNAME record**:
     - `www` → `vkshchndra.github.io`
   - **A records** (`@` → each IP below, so `vikashchandra.in` redirects to `www.vikashchandra.in`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
3. Upload the updated `index.html`, `robots.txt`, `sitemap.xml`, `CNAME`, and `README.md` to `https://github.com/vkshchndra/vikashchandra` (`main` branch).
4. In GitHub **Settings → Pages → Custom domain**, verify it shows **`www.vikashchandra.in`**, wait for the DNS check to pass, and enable **Enforce HTTPS**.
5. Once live, add `https://www.vikashchandra.in/` to **Google Search Console** (submit `sitemap.xml` and request indexing) and update your **Google Scholar** Homepage URL to `https://www.vikashchandra.in/`.

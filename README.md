# Vikash Chandra — Academic Website

A responsive, zero-dependency static academic portfolio built from the files in `G:\My Drive\Wbsite`, configured for **GitHub Pages** (`https://vkshchndra.github.io/vikashchandra/`) and **Google Search indexing**.

## Folder Structure

```text
vikash-chandra-website/
├── index.html          # Main academic portfolio page (with SEO & Schema.org JSON-LD)
├── styles.css          # Light/dark editorial theme + responsive & print styles
├── script.js           # Theme toggle, publication filter/search, BibTeX modal, scroll-spy
├── robots.txt          # Crawler instructions pointing to sitemap.xml
├── sitemap.xml         # XML sitemap for Google Search Console
├── .nojekyll           # Ensures GitHub Pages serves all files as-is
├── assets/
│   ├── profile.jpg     # Portrait photo
│   └── Vikash_CV.pdf   # Curriculum Vitae
└── README.md
```

## Step 1: Publish Live on GitHub Pages (`https://vkshchndra.github.io/vikashchandra/`)

1. Open your repository: `https://github.com/vkshchndra/vikashchandra`
2. On the empty repo screen, click **`uploading an existing file`** (inside the **Quick setup** box).
3. Drag all files **inside** `vikash-chandra-website/` (`index.html`, `styles.css`, `script.js`, `robots.txt`, `sitemap.xml`, `.nojekyll`, `README.md`, and the **`assets`** folder) into the upload box.
4. Click **Commit changes** (GitHub creates the `main` branch automatically).
5. Go to **Settings → Pages** → under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → click **Save**.
6. Wait ~1–2 minutes and open `https://vkshchndra.github.io/vikashchandra/`.

## Step 2: Publish & Index on Google Search

1. Open **Google Search Console**: https://search.google.com/search-console
2. Click **Add property** → **URL prefix** → enter `https://vkshchndra.github.io/vikashchandra/`.
3. Choose **HTML tag** verification, copy the `<meta name="google-site-verification" content="..." />` tag, and paste it into `<head>` in `index.html`. Commit and push to GitHub, wait ~1 minute, then click **Verify**.
4. In Search Console, go to **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
5. Use **URL Inspection** → enter `https://vkshchndra.github.io/vikashchandra/` → click **Request Indexing**.
6. Open your **Google Scholar** profile → click edit → set **Homepage** to `https://vkshchndra.github.io/vikashchandra/` and save.

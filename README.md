# Chitra Sharma — Portfolio

Personal portfolio site. Single-page, vanilla HTML/CSS/JS, deploys to GitHub Pages with no build step.

**Live:** https://chitrasharma-123.github.io/portfolio/ *(after deployment)*

---

## Stack

- HTML5
- CSS3 (custom properties, grid, flexbox)
- Vanilla JavaScript (no frameworks)
- Google Fonts (Fraunces, Inter Tight, JetBrains Mono)

No build tools. No npm. Just three files.

---

## Project structure

```
portfolio/
├── index.html      Page structure & content
├── styles.css      All styling
├── script.js       Footer year + scroll reveal
└── README.md       This file
```

---

## Run locally

Just open `index.html` in a browser. Or use a tiny local server:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

---

## Deploy to GitHub Pages

1. Create a new repository on GitHub named `portfolio` (or anything).
2. Push these files to the `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/chitrasharma-123/portfolio.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Source: Deploy from branch → main → /(root) → Save**.
4. Wait ~1 minute. Site will be live at `https://chitrasharma-123.github.io/portfolio/`.

---

## TODO before publishing

- [ ] Replace 2 college-project placeholders in `index.html` with real projects
- [ ] Add live snippet-manager link once deployed
- [ ] Add `og:image` meta tag with a screenshot for link previews
- [ ] Add a favicon

---

## Customization notes

- All colors live as CSS variables in `:root` (top of `styles.css`)
- Section structure is the same across the page — easy to add/remove sections
- The accent color (`--accent`) drives the warm orange highlights; change it once and the whole site re-themes

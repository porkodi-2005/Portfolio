# Porkodi S — Portfolio

A single-page developer portfolio built with plain HTML, CSS and JavaScript (no build step required).

**Live structure:**
- `index.html` — page content
- `css/styles.css` — design system (colors, type, layout)
- `js/main.js` — terminal typing effect + scroll reveal

## Run it locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/porkodiselvam988-ux/YOUR-REPO-NAME.git
git push -u origin main
```

## Publish for free with GitHub Pages

1. Push the repo to GitHub (steps above).
2. On GitHub, go to **Settings → Pages**.
3. Under **Source**, choose the `main` branch and `/ (root)` folder, then **Save**.
4. Your site will be live at `https://porkodiselvam988-ux.github.io/YOUR-REPO-NAME/` within a minute or two.

## Customizing

- Update contact details, project copy, or timeline entries directly in `index.html`.
- Colors and fonts are defined as CSS variables at the top of `css/styles.css` under `:root`.

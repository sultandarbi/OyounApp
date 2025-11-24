Oyoun — Static version for GitHub Pages

This repository contains the original React-based project. For a simple, public, and live demo we added a plain HTML/CSS/JavaScript static site under the `docs/` folder.

What I added
- `docs/index.html` — single-page static landing page
- `docs/styles.css` — simple styles
- `docs/app.js` — small vanilla JS interactions

Publish to GitHub Pages (quick method)
1. Commit and push all changes to your repository (assumes branch 'main'):

    git add .
    git commit -m "Add static docs site for GitHub Pages"
    git push origin main

2. In GitHub, go to your repository → Settings → Pages → Build and deployment → Source.
   - Select: Branch 'main' and folder '/docs' then Save.
   - GitHub will publish the site at https://<your-username>.github.io/<repo-name>/

Test locally
- Open `docs/index.html` in a browser directly, or run a simple local server with Python:

    python -m http.server 8080

Then open: http://localhost:8080/docs/

Notes and next steps
- This is a minimal single-page static conversion that preserves the look and sections from the React app.
- If you want multiple pages (Products, Clinics, Profile), I can create additional static pages and wire them together.
- If you prefer automatic deploys on push, I can add a GitHub Actions workflow that deploys `/docs` to GitHub Pages.

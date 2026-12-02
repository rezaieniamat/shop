# Lumora: demo online shop

HTML + Vanilla JS (ES modules) + Tailwind CSS v4, built with Vite. No backend, no framework.
Checkout, login, register, forgot-password and newsletter are **demos** (data stays in your browser).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the build
```

## Deploy to GitHub Pages
1. Create a GitHub repository and push this project to the `main` branch.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push any change. `.github/workflows/deploy.yml` builds the site and publishes it at
   `https://USERNAME.github.io/REPOSITORY-NAME/`.

The workflow passes `BASE_PATH=/REPOSITORY-NAME/` to Vite automatically. If your repo is named
`USERNAME.github.io`, change `BASE_PATH` in the workflow to `/`.
Test the GitHub path locally: `BASE_PATH=/REPOSITORY-NAME/ npm run build && npm run preview`.

## Customise
- Products and categories: `src/data/products.js` (use real photos by adding files to `public/images/`)
- Colours: `src/styles/main.css` (`@theme`) · Shipping rules: `src/utils/format.js`
- Each page is `*.html` (tiny stub) + `src/pages/*.js`; shared UI lives in `src/components/`
- To add a page: create `name.html` + `src/pages/name.js`, and add `'name'` to `pages` in `vite.config.js`

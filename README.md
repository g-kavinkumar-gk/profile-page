# Kavinkumar G | Cybersecurity Portfolio

React + Vite portfolio, configured for GitHub Pages.

## Run locally

```sh
npm install
npm run dev
```

## Deploy

Push this repository to GitHub using the `main` branch, then enable **GitHub Actions** as the Pages build and deployment source in the repository's Pages settings. The workflow in `.github/workflows/deploy.yml` builds and deploys the site on each push.

Vite uses `/profile-page/` for production builds and `/` during local development. Keep the GitHub repository name as `profile-page` so the production asset paths match the Pages URL.
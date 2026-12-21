# Portfolio

## CI/CD

[GitHub Actions](.github/workflows/portfolio.yml) runs ESLint and builds the site
on every push and on pull requests targeting `master`. A successful push to
`master` or a manual run on that branch deploys the same build to GitHub Pages.

Before the first deployment, select **GitHub Actions** as the source in
**Settings → Pages → Build and deployment**. To rerun the deployment, choose
**Actions → Portfolio CI/CD → Run workflow** on `master`.

To reproduce the checks locally with Node.js 22, run

```sh
npm ci
npm run lint -- --max-warnings=0
npm run build -- --base=./
```

Keep public image and résumé links relative so they also work under `/Portfolio/`.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

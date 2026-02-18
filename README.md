# example-cra

A client-side counter app built with [Create React App](https://create-react-app.dev/), ready to deploy on [Trapiche](https://trapiche.cloud).

## Deploy on Trapiche

1. Push this repo to your GitHub account
2. Go to [trapiche.cloud](https://trapiche.cloud) and create a new deployment
3. Select this repository — Trapiche detects CRA automatically
4. Done. Files are served from Magalu Cloud Storage.

## Detection

Trapiche detects this as a **Create React App** project via `"react-scripts"` in `package.json`.
- Deploy mode: **Static** → Magalu Cloud Storage
- Build output: `build/`
- Build command: `npm run build`

## Local development

```bash
npm install
npm start
# open http://localhost:3000
```

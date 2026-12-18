# ows-diagram-editor-smoke-test

Smoke test for installing the [`@openworkflowspec/diagram-editor`](https://www.npmjs.com/package/@openworkflowspec/diagram-editor) in a minimal Vite + React app.

## Run locally

```bash
npm install
npm run start
```

Open http://localhost:5173: a hello-world workflow is shown as a diagram.

## Other commands

```bash
npm run build       # production build in dist/
npm run typecheck   # TypeScript check
```

## CI

The `Build` GitHub Actions workflow runs `npm ci`, upgrades to the latest published `@openworkflowspec/diagram-editor` (`npm install @openworkflowspec/diagram-editor@latest`), prints the installed version, then runs `npm run typecheck` and `npm run build`. Trigger it manually from the Actions tab (`workflow_dispatch`).

## Structure

- `src/index.html`, `src/main.tsx`: app that mounts `DiagramEditor`
- `vite.config.ts`: Vite config (root `src/`, React plugin)
- `tsconfig.json`: TypeScript config

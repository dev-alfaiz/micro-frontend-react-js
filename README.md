# Micro-Frontend Example (Module Federation)

This repository demonstrates a minimal micro-frontend setup using Webpack 5 Module Federation.
It contains three applications developed for local development and testing:

- `container` (host) — port 3000
- `homepage` (remote) — port 3001
- `course` (remote) — port 3002

Each remote exposes `./App` which the container imports using Module Federation (e.g. `import HomePage from 'homepage/App'`).

---

## Repo structure

- container/
  - webpack.config.js  — host (container) webpack + remotes configuration
  - src/               — container React app and routing
- homepage/
  - webpack.config.js  — remote homepage webpack config (exposes `./App`)
  - src/               — homepage React app
- course/
  - webpack.config.js  — remote course webpack config (exposes `./App`)
  - src/               — course React app

Each app has its own `package.json` and devDependencies used to run a standalone webpack dev server.

---

## Getting started (local development)

1. From the repository root, install dependencies for each project. You can run these in separate terminals for speed.

```bash
# from repo root
cd container
npm install
cd ../homepage
npm install
cd ../course
npm install
```

2. Start each app in its own terminal (recommended order: remotes first, then container):

```bash
# start homepage remote
cd homepage
npm start

# start course remote
cd course
npm start

# start container host
cd container
npm start
```

3. Open the container in your browser at `http://localhost:3000` and navigate to the routes:
- `/homepage` — mounts the remote `homepage` app
- `/course` — mounts the remote `course` app

---

## Build for production

Each project can be built with its `build` script, which produces a `dist/` folder.

```bash
cd homepage && npm run build
cd course && npm run build
cd container && npm run build
```

When building for production, ensure remote `publicPath` and hosting are set correctly so the container can fetch the `remoteEntry.js` files from the deployed URLs.

---

## Module Federation notes

- The container's `webpack.config.js` lists `remotes` as:

```js
remotes: {
  homepage: 'homepage@http://localhost:3001/remoteEntry.js',
  course: 'course@http://localhost:3002/remoteEntry.js',
}
```

- Each remote exposes modules under `exposes` (example in `homepage` and `course`):

```js
exposes: {
  './App': './src/App',
},
```

- Shared packages: `react` and `react-dom` are configured as singletons in each project's `ModuleFederationPlugin`. This avoids multiple React copies in the same runtime. In this example they are also marked `eager: true` for simplicity in development; review and adjust for production.

---

## Troubleshooting

- Error: "Loading script failed" or blank screen
  - Verify the remote dev server is running and serving `remoteEntry.js` (check `http://localhost:3001/remoteEntry.js`).
  - Check browser console network tab for 404s or CORS errors.
  - Ensure `devServer.headers` allows cross-origin requests during local development.

- Error: "Cannot find module 'webpack/container/remote/homepage/App'"
  - Confirm the remote exposes the exact path (`'./App'`) and container imports `homepage/App`.
  - Ensure `remoteEntry.js` is being loaded by the container (network tab) and paths in `remotes` point at the correct host:port.

- Error: Shared module is not available for eager consumption
  - Ensure all apps share the same major versions of `react`/`react-dom` and are declared as shared in each webpack config.

---

## What I changed (comments)

Small explanatory comments were added to the following files to help document the configuration and runtime behavior:

- `container/webpack.config.js`
- `homepage/webpack.config.js`
- `course/webpack.config.js`
- `container/src/App.js`
- `homepage/src/App.js`
- `course/src/App.js`

These comments explain Module Federation remotes/exposes and the routing in the container.

---

## Commit & push suggestions

After verifying locally, create a single commit and push to your remote GitHub repository:

```bash
git add .
git commit -m "Add comments and README; document Module Federation setup"
git push origin main
```

(Adjust branch name as appropriate.)

---

If you want, I can also:
- Add a root-level script to start all apps in parallel (using `concurrently`),
- Add CI/workflow files for building each app, or
- Create an example Docker compose to serve built `dist` folders.

Let me know which of those you'd like next.

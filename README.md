# MyKit and kit-demo

This repository contains the `@my/kit` Angular library and the `kit-demo` application that consumes it.

## Layout

- `my-kit/` — library Angular workspace: source, library tests, and its own playground.
- Root `src/` — demo application using the installable library tarball.
- `my-kit-0.0.2.tgz` — the library package used by the demo. Keep it committed while root `package.json` references it.

## Run the demo

From the repository root:

```powershell
npm ci
npm start
```

Open `http://localhost:4200/`.

## Build and test the demo

```powershell
npm run build
npm test -- --watch=false
```

## Build and test the library

The library has its own `package.json` and lockfile:

```powershell
npm ci --prefix my-kit
npm run build:kit
npm run test:kit
```

## Update the demo's library package

After changing library source, increase the version in `my-kit/projects/my/kit/package.json`, then from the repository root:

```powershell
npm run build:kit
npm pack ./my-kit/dist/my/kit --pack-destination .
npm install ./my-kit-NEW_VERSION.tgz
```

Update the tarball reference in the root `package.json` if the version changed. Commit the source, tarball, package manifest, and root lockfile together.

# RuralConnect 2026: Local Setup on Windows

## Requirements

- Windows 10 or 11
- Node.js 20.9 or newer, which includes npm: https://nodejs.org/
- Git for cloning the repository: https://git-scm.com/download/win

Git is only needed to clone or update the source. It is not needed to launch an already-cloned checkout.

## Install

Open PowerShell in the repository folder and install the locked dependencies:

```powershell
npm ci
```

The first launch through `start.bat` also runs `npm ci` automatically if dependencies are not installed.

## Start

Double-click `start.bat`. It starts the Next.js development server in a separate command window and opens:

http://localhost:3000

To start it manually from PowerShell instead:

```powershell
npm run dev -- --hostname 0.0.0.0
```

Keep the server window open while using the site. Press `Ctrl+C` in that window to stop the server.

## Build and checks

```powershell
npm run build
npm run lint
npm run typecheck
npm test
```

The project is configured for static export (`output: "export"`), so `npm run build` writes the production site to `out`. `npm run start` (`next start`) is not supported with this configuration; use the development command above for local work.

The repository's current formatting, lint, unit, and browser test expectations include pre-existing failures. In particular, its end-to-end web-server config uses `next start`, which conflicts with static export.
# ordel-v1-demo — Setup & Run (Homebrew / Option C)

This repository uses Next.js and pnpm. The development environment we used on macOS required Node.js >= 20.9.0. Below are the exact steps (Homebrew method) to set up the same environment so your friend can run the project exactly as you did.

## Prerequisites
- macOS with Homebrew installed (https://brew.sh)
- git
- Python 3 (optional — used for creating a `.venv` if you need a Python environment)

## 1) Install Node.js (Homebrew — Option C)
Next.js in this repo requires Node >= 20.9.0. Using Homebrew we installed Node 20:

```bash
# install Node 20 via Homebrew
brew install node@20

# (optional) link it into your PATH so `node`/`npm` point to this version
brew link --force --overwrite node@20

# verify
node -v   # should show v20.x (>= 20.9.0)
``` 

If you prefer not to link system-wide, you can still use the `node` binary at the Homebrew path; linking is convenient for development.

## 2) Install pnpm (if you don't have it)
pnpm is used in this project. If `pnpm` is missing, install it globally with npm:

```bash
npm install -g pnpm
pnpm -v
```

## 3) (Optional) Create a Python virtualenv
I created a Python virtual environment named `.venv` in the repo root while working on the project. This is optional and only required if you need Python packages for local tools/scripts.

```bash
# create and activate venv (macOS / zsh)
python3 -m venv .venv
source .venv/bin/activate

# when finished, deactivate
deactivate
```

Note: `.venv/` is already added to `.gitignore` in this repo.

## 4) Install Node dependencies
Run this in the repository root (where `package.json` lives):

```bash
pnpm install
```

If you see a message about ignored build scripts (for packages like `sharp`), you can optionally run:

```bash
pnpm approve-builds
pnpm install
```

and approve the builds you trust.

## 5) Start the dev server
After the dependencies are installed and Node is at least v20.9.0, start the Next.js dev server:

```bash
pnpm dev
```

This runs the script defined in `package.json`:

- `dev` => `next dev`
- `build` => `next build`
- `start` => `next start`

Open http://localhost:3000 in your browser (or the port printed in the terminal).

## Troubleshooting
- Error: "You are using Node.js X. For Next.js, Node.js version \">=20.9.0\" is required." — Upgrade Node to >=20.9.0 (see step 1).
- `pnpm: command not found` — install pnpm (step 2).
- Native build script warnings (sharp, etc.) — run `pnpm approve-builds` and re-install.

## Quick checklist to copy to your friend

```text
1. brew install node@20
2. brew link --force --overwrite node@20
3. npm install -g pnpm
4. pnpm install
5. pnpm dev
```

## Notes
- This README documents the Homebrew (Option C) approach used by the original developer. If your friend prefers per-user managers (nvm) or toolchain pinning (Volta), those are good alternatives.
- If you need me to include nvm or Volta instructions in this README, tell me which one and I'll add them.

---

Happy hacking — send this file to your friend and they should be able to get the app running locally the same way you did.
# Ordel V1 Demo

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/drokees-projects/v0-ordel-v1-demo)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/hlu2ZBELYJL)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/drokees-projects/v0-ordel-v1-demo](https://vercel.com/drokees-projects/v0-ordel-v1-demo)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/hlu2ZBELYJL](https://v0.app/chat/hlu2ZBELYJL)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
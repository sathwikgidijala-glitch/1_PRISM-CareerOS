# PRISM OS V3 deployment notes

## GitHub

Create a repository, extract this archive, and push the contents. Do not commit `.env` files or API keys.

## Render

Use the included `render.yaml`, or set the commands manually:

- Build command: `corepack enable && pnpm install --frozen-lockfile && pnpm build`
- Start command: `pnpm start`
- Environment: `NODE_ENV=production`

The app listens on Render's `PORT` value.

## Google Cloud Shell

Extract the archive, run `corepack enable`, `pnpm install`, `pnpm build`, then `pnpm start`. For a public URL, deploy the resulting Node service to the Google Cloud product you choose and keep secrets in its secret manager.

## Windows executable

`PRISM-OS-V3.exe` is a portable Node server executable. Double-click it, then open `http://localhost:3000` in a browser. Set `PORT` before launching if port 3000 is already in use.

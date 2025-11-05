## Development and Build Guide

### 1) Environment Variables

- Copy `.env.example` to `.env`:
  - Windows (PowerShell): `Copy-Item .env.example .env`
  - macOS/Linux: `cp .env.example .env`
- Open `.env` and configure required variables, for example:
  - `NEXT_PUBLIC_API_URL=<your_api_url>`
  - Important: Set `NEXT_PUBLIC_API_URL` to the corresponding environment domain (development/staging/production).

### Prerequisites

- Node.js: `>=20.x` (LTS recommended)
- Yarn: `>=1.22.x`

### 2) Install Dependencies

- Yarn: `yarn`

### 3) Run Development

- Yarn: `yarn dev`
- Open `http://localhost:3000` in your browser.

### 4) Build and Run Production

- Yarn:
  - Build: `yarn build`
 - Start: `yarn start`
 
Note: These commands require Node.js (version `>=20.x`) and Yarn (version `>=1.22.x`) installed on your machine.

### Additional Setup Notes

- Use Corepack to ensure the correct Yarn version:
  - Windows (PowerShell): `corepack enable` then `corepack prepare yarn@1.22.22 --activate`
- Configure `NEXT_PUBLIC_API_URL` with a full URL (e.g., `https://api.example.com`), no trailing slash.
- Backend must allow CORS for dev with credentials:
  - Allow origin `http://localhost:3000`
  - Enable `Access-Control-Allow-Credentials: true`
  - Ensure cookie and Authorization headers are accepted
- Socket.IO is initialized using `NEXT_PUBLIC_API_URL`; the backend should expose Socket.IO at the same base URL.
- Image domains:
  - `next.config.ts` currently allows any HTTPS domain for images (dev only). In production, restrict `images.remotePatterns` to your exact domains.
- Type checking and lint:
  - Run `yarn tsc --noEmit` then `yarn lint` to verify types and code style.
- Ports:
  - Dev server runs at `http://localhost:3000`
  - Production start script uses port `3030` (`yarn start -p 3030`)

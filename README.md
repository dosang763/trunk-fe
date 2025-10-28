## Development and Build Guide

### 1) Environment Variables

- Copy `.env.example` to `.env`:
  - Windows (PowerShell): `Copy-Item .env.example .env`
  - macOS/Linux: `cp .env.example .env`
- Open `.env` and configure required variables, for example:
  - `NEXT_PUBLIC_API_URL=<your_api_url>`
  - Important: Set `NEXT_PUBLIC_API_URL` to the corresponding environment domain (development/staging/production).

### 2) Install Dependencies

- NPM: `npm install`
- Yarn: `yarn`

### 3) Run Development

- NPM: `npm run dev`
- Yarn: `yarn dev`
- Open `http://localhost:3000` in your browser.

### 4) Build and Run Production

- NPM:
  - Build: `npm run build`
  - Start: `npm run start`
- Yarn:
  - Build: `yarn build`
  - Start: `yarn start`

Note: These commands require Node.js and a package manager (npm or yarn) installed on your machine.

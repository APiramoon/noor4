# Noor Energy (نور انرژی)

Corporate platform for a utility-scale solar EPC firm. Next.js (App Router) + TypeScript + Tailwind CSS v4. Primary locale Persian (`fa`, RTL) at `/fa`, English (`en`, LTR) at `/en`; `/` redirects via middleware with `NEXT_LOCALE` cookie persistence. Dark/light/system themes via `next-themes` (`data-theme` semantic tokens in `src/styles/tokens.css`). No photographs anywhere — all visuals are deterministic SVG/canvas components (`src/components/visuals/`).

## Develop
```bash
npm ci && npm run dev   # http://localhost:3000 → /fa
npm run typecheck && npm run lint && npm run build
```

## Swap the logo later
Replace `public/brand/logo-dark.svg`, `logo-light.svg`, `mark.svg` (keep the names) — see `public/brand/README.md`. `BrandLogo` falls back to a geometric mark if a file fails to load.

## Deploy on a VM (3 commands)
```bash
git clone <repo> && cd noor4
docker compose up -d --build
sudo cp deploy/nginx.noor-energy.conf /etc/nginx/sites-available/noor-energy && sudo ln -s /etc/nginx/sites-available/noor-energy /etc/nginx/sites-enabled/ && sudo nginx -t && sudo systemctl reload nginx
```
App listens on port `3000` (Next.js `standalone` output, multi-stage `Dockerfile`).

Copy lives in `src/i18n/fa.ts` / `src/i18n/en.ts` (marked placeholder, centrally replaceable). Fonts: IBM Plex Sans Arabic (fa build-safe fallback; IranYekanX/Peyda/Dana slots documented in tokens), Plus Jakarta Sans + JetBrains Mono (en/telemetry). **Vazir is intentionally not used.**

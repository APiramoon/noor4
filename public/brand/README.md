# Brand assets — drop-in instructions

When the final Noor Energy identity arrives, replace these files (keep exact names):

| File | Used for | Spec |
|---|---|---|
| `logo-dark.svg` | Dark-ink logo on **light** theme | SVG, transparent bg, height ~48 viewBox units |
| `logo-light.svg` | Light-ink logo on **dark** theme | SVG, transparent bg, same geometry as above |
| `mark.svg` | Standalone mark / favicon source | Square SVG, ≥ 48×48 viewBox |

No code changes needed: `src/components/brand/BrandLogo.tsx` loads them automatically and falls back to the built-in geometric mark if a file is missing. After replacing, run `npm run build` and hard-refresh (assets are served from `/brand/*`).

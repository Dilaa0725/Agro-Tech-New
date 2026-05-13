# AGENTS.md

## Cursor Cloud specific instructions

This is a pure frontend React + Vite single-page application (no backend, no database, no environment variables needed).

### Quick reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Preview build | `npm run preview` |

### Notes

- The dev server runs on port **5173** by default. Use `npm run dev -- --host 0.0.0.0` to expose to all interfaces.
- ESLint has 3 pre-existing errors in `MouseCursor.jsx` and `Preloader.jsx`. These are known and not blocking.
- There are no automated tests configured in this project (no test framework/runner).
- All content data is hardcoded in JSX components; there are no API calls or `.env` files.
- The contact form and newsletter subscription log to the console (no real backend submission).
- Two CDN scripts (Font Awesome CSS, WOW.js) are loaded in `index.html` but both are also installed via npm, so offline development works.

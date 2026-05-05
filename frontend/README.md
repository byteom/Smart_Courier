# SmartCourier frontend

React 19, Vite, and plain JavaScript (`.js` / `.jsx`). State uses Redux Toolkit and redux-persist (auth); API calls use Axios via `src/services/apiClient.js`.

## Prerequisites

- Node.js 20+ (recommended)
- Backend API gateway running (default `http://localhost:8080`) when you exercise auth, deliveries, etc.

## Setup

```bash
npm install
```

## Environment

Copy or edit `.env` in this folder:

- **`VITE_API_BASE_URL`** — API base path for Axios (e.g. `http://localhost:8080/gateway`). If you use a relative value like `/gateway`, the Vite dev server must proxy it (see `vite.config.js`).

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Dev server (HMR)         |
| `npm run build`| Production build → `dist`|
| `npm run lint` | ESLint                   |
| `npm run preview` | Preview production build locally |

## Dev proxy

[`vite.config.js`](vite.config.js) proxies `/gateway` to `http://localhost:8080` so you can point `VITE_API_BASE_URL=/gateway` and avoid browser CORS during local development. Alternatively, call the gateway directly with a full `VITE_API_BASE_URL` if the gateway allows your dev origin (CORS).

## Project layout (high level)

- `src/main.jsx` — React root, Redux `Provider`, `PersistGate`
- `src/App.jsx` — routes
- `src/redux/` — slices and store
- `src/services/` — Axios client and domain API helpers
- `src/pages/` — page components
- `src/components/` — shared UI and layout

# Agrove Frontend Deployment

The frontend is a Vite-built React single-page application. It is ready to deploy as a Render Static Site and is configured to use the Agrove backend hosted at:

https://agrove-farm.onrender.com

It also includes `vercel.json` for deployment on Vercel.

## Render settings

Root directory:

frontend

Build command:

npm ci && npm run build

Publish directory:

dist

Environment variable:

VITE_API_BASE_URL=https://agrove-farm.onrender.com

## SPA routing

Because the application uses React Router, configure a Render rewrite from `/*` to `/index.html` with status 200. This allows direct navigation and browser refreshes on routes such as `/dashboard`, `/fields`, `/activities`, `/advisory`, and `/admin/advisory`.

## Local development

```text
npm ci
npm run dev
```

Local development uses the Vite proxy and forwards `/farm` requests to `http://localhost:3000` by default. Set `VITE_DEV_API_TARGET` to override the local backend target.

## Validation commands

```text
npm test
npm run lint
npm run build
```

## Deployment notes

The backend must allow the deployed frontend origin through its `FRONTEND_ORIGIN` environment variable. Use the exact frontend URL, including the protocol and without a trailing slash. Do not put private backend credentials in frontend environment variables; Vite variables are bundled into the browser application.

## Vercel settings

Set the Vercel project root directory to `frontend` when deploying the repository. The included configuration sets the install command to `npm ci`, the build command to `npm run build`, the output directory to `dist`, and rewrites all client-side routes to `/index.html`.

Add this Vercel environment variable for Production, Preview, and Development as needed:

`VITE_API_BASE_URL=https://agrove-farm.onrender.com`

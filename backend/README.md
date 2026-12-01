# Agrove Backend Deployment

The backend is a Node.js and Express service. It exposes the application API under `/farm` and provides deployment probes at `/healthz` and `/readyz`.

## Required configuration

Copy `.env.example` to `.env` for local use or configure the same values in the deployment platform's secret manager. `MONGO_URI` and `JWT_SECRET` are required. Production deployments must also set `NODE_ENV=production` and either `FRONTEND_ORIGIN` or `VERCEL_FRONTEND_URL`.

Never commit `.env`, database credentials, JWT secrets, email keys, or Cloudinary secrets.

## Run locally

```text
npm ci
npm start
```

The service listens on `PORT`, defaulting to 5000. The process connects to MongoDB before accepting traffic.

## Probes

`GET /healthz` confirms that the process is running.

`GET /readyz` returns HTTP 200 only when the MongoDB connection is ready. Use this endpoint for load-balancer readiness checks.

## Operations

Use `npm test` before deployment. Use `npm run make-admin -- user@example.com` only as an explicit administrative operation. Use `npm run seed-advisories` when the advisory seed data must be applied.

The process handles SIGTERM and SIGINT, stops accepting new connections, closes the HTTP server, and then closes the MongoDB connection.

## Vercel frontend integration

Set the Render service variables to allow the deployed Vercel origin:

`FRONTEND_ORIGIN=https://your-project.vercel.app`

For Vercel preview deployments, add one or more preview URLs to `VERCEL_PREVIEW_URL`, separated by commas. Set `COOKIE_SAME_SITE=none` in production because the Vercel frontend and Render backend use different domains.

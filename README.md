# Agrove Farm

Agrove Farm is a full-stack farm management and agricultural advisory application. It gives farmers one place to manage farms and fields, record activities, view weather, and receive crop- and soil-aware recommendations. Administrators can manage advisory content and review audit logs.

## Highlights

- Farmer and administrator authentication with JWT access tokens, refresh sessions, password recovery, and role-based access control.
- Farm, field, crop, soil, and activity management.
- Seven-day field weather forecasts with geocoding, caching, provider fallback, and weather-driven farm advisories.
- Crop and soil advisory content managed by administrators.
- Analytics, CSV exports, image uploads, audit logging, and responsive React screens.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, React Router, Zustand, Vite, Lucide React, React Toastify |
| Backend | Node.js, Express 5, Mongoose, MongoDB, JWT, bcrypt, Multer |
| Integrations | Open-Meteo, optional WeatherAPI.com fallback, EmailJS, optional Cloudinary |
| Testing | Node’s built-in test runner and frontend weather-service tests |

## Repository architecture

```text
Agrove-Farm/
├── backend/
│   ├── server.js                 # Express bootstrap, CORS, middleware, /farm mount
│   ├── config/db.js              # MongoDB connection
│   ├── routes/                   # HTTP route definitions grouped by feature
│   ├── controllers/              # Request/response handlers
│   ├── services/                 # Business logic and external integrations
│   │   └── auth/                 # JWT, sessions, email, and authentication logic
│   ├── models/                   # Mongoose schemas and MongoDB models
│   ├── middlewares/              # Auth, roles, audit, request IDs, and errors
│   ├── data/                     # Weather rules and advisory templates
│   ├── scripts/                  # make-admin and advisory seed utilities
│   ├── tests/                    # Backend unit tests
│   ├── .env.example               # Backend configuration template
│   └── package.json
├── frontend/
│   ├── src/App.jsx               # Client routes, guards, session bootstrap
│   ├── src/pages/                # Landing, auth, dashboard, records, advisory, admin pages
│   ├── src/components/           # Shared guards, widgets, and dashboard components
│   ├── src/services/             # API clients for auth, farms, tasks, weather, advisory, etc.
│   ├── src/stores/               # Zustand auth and farm state
│   ├── src/styles/               # Feature and theme stylesheets
│   ├── public/                   # Static logos and icons
│   ├── vite.config.js            # Vite dev server and /farm proxy
│   └── package.json
├── LICENSE
└── README.md
```

`node_modules`, build output, and local secrets are intentionally not part of the architecture above.

## Prerequisites

- Node.js 18+ recommended
- npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- EmailJS credentials for email features
- A WeatherAPI.com key only if the backend fallback provider is required
- Cloudinary credentials only if image uploads are enabled in the deployment

## Configuration

Create `backend/.env` from `backend/.env.example`. Never commit this file or reuse credentials from another environment.

### Backend variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | Backend port; defaults to `5000` in code. The checked-in example uses `3000`. |
| `MONGO_URI` | Yes | MongoDB connection string. |
| `MONGO_DB_NAME` | No | Database name used by seed utilities; defaults to `agrove-farm`. |
| `JWT_SECRET` | Yes | Secret used to sign and verify access tokens. Use a long random value. |
| `FRONTEND_ORIGIN` | No | Comma-separated allowed frontend origins; defaults to `http://localhost:5173`. |
| `NODE_ENV` | No | Use `production` to enable secure auth cookies. |
| `WEATHERAPI_KEY` | No | WeatherAPI.com fallback key. Open-Meteo is the primary weather provider. |
| `EMAILJS_SERVICE_ID` | Yes for email | EmailJS service identifier. |
| `EMAILJS_TEMPLATE_ID` | Yes for recovery email | Password/recovery email template identifier. |
| `EMAILJS_USERNAME_TEMPLATE_ID` | Yes for username recovery | Username recovery template identifier. |
| `EMAILJS_PUBLIC_KEY` | Yes for email | EmailJS public key. |
| `EMAILJS_PRIVATE_KEY` | Yes for email | EmailJS private key. |
| `CLOUDINARY_CLOUD_NAME` | Only for uploads | Cloudinary cloud name. |
| `CLOUDINARY_API_KEY` | Only for uploads | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Only for uploads | Cloudinary API secret. |

The frontend currently uses same-origin `/farm` requests through the Vite proxy. `VITE_API_BASE_URL` is only used by the username-recovery helper when an absolute backend URL is needed. Optional demo-login values are `VITE_DEMO_ADMIN_USERNAME` and `VITE_DEMO_ADMIN_PASSWORD`; do not expose real administrative credentials in frontend variables.

## Local development

Install dependencies in each application:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Start the backend in one terminal:

```bash
cd backend
npm run dev
```

Start the frontend in another:

```bash
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`. Vite forwards `/farm/*` API calls to `http://localhost:3000`; if the backend runs on another port, update `frontend/vite.config.js`.

## Common commands

```bash
# Backend
cd backend
npm start                  # production-style server
npm test                   # backend tests
npm run make-admin -- user@example.com

# Frontend
cd frontend
npm run build              # production build
npm run preview            # preview the build
npm test                   # frontend weather-service tests
npm run lint               # Oxlint
```

Run the advisory seed script directly when initial advisory records are needed:

```bash
cd backend
node scripts/seed-advisories.js
```

## How the workflow works

1. **Application startup** — The backend loads environment variables, validates `JWT_SECRET`, connects to MongoDB, configures CORS and middleware, and mounts all API routes below `/farm`. The frontend starts through Vite and proxies those requests to the backend.
2. **Authentication** — A user signs up or logs in. The backend verifies credentials, creates a session, and returns an access token while using refresh cookies for session renewal. The frontend stores the access token in its auth store and automatically retries a request once after a `401` by calling `/farm/auth/refresh`.
3. **Farm setup** — A farmer creates or updates a farm and its fields, including location, crops, soil type, and crop stage. The selected farm is kept in the farm context/store and included in feature requests.
4. **Daily management** — Dashboard, fields, activities, profile, analytics, and export screens call feature-specific service modules. Backend routes pass through controllers, services, models, and shared error handling.
5. **Weather and advisories** — Field coordinates are sent to Open-Meteo for geocoding and a seven-day forecast. Results are cached for 30 minutes. Weather data is normalized, matched against `backend/data/weatherRules.json`, and converted into prioritized recommendations by the advisory generator. If the primary provider fails, the optional WeatherAPI fallback is attempted.
6. **Crop advisory lookup** — The advisory service matches published advisory records to a farmer’s crop and soil, then selects the stage-specific guidance. Administrators create or update published content from the admin advisory page.
7. **Security and traceability** — Auth and role middleware protect farmer/admin routes. Admin access is restricted by role, and denied admin requests plus relevant actions are recorded by the audit middleware and audit service.
8. **Errors and navigation** — API errors are converted into `401`, `404`, or `500` application pages. Toasts provide user feedback while the frontend services centralize request, token, and download behavior.

## API organization

All endpoints are prefixed with `/farm`:

- `/farm/auth` — registration, login, refresh, logout, and recovery
- `/farm/details` — farm and field records, setup, and CSV export
- `/farm/tasks` — activity/task CRUD and export
- `/farm/weather` — location search, field forecasts, and farm advisories
- `/farm/advisory` — farmer advisory lookup and admin advisory management
- `/farm/analytics` — farmer and admin analytics
- `/farm/uploads` — image upload handling
- `/farm/admin` — audit logs and administrative operations

## Security notes

- Replace every placeholder with environment-specific values.
- Rotate any credential that has been exposed or committed previously.
- Keep `backend/.env` out of version control and do not place private keys in frontend variables.
- Use HTTPS and secure cookies in production, configure an explicit `FRONTEND_ORIGIN`, and use a strong unique `JWT_SECRET`.

## License

This project is distributed under the license in [LICENSE](LICENSE).

const required = ['MONGO_URI', 'JWT_SECRET'];

function loadEnv() {
  const missing = required.filter((key) => !String(process.env[key] || '').trim());
  if (missing.length) throw new Error(`Missing required environment variable(s): ${missing.join(', ')}`);
  const frontendOrigins = [process.env.FRONTEND_ORIGIN, process.env.VERCEL_FRONTEND_URL, process.env.VERCEL_PREVIEW_URL]
    .filter(Boolean).flatMap((value) => String(value).split(',')).map((origin) => origin.trim().replace(/\/$/, '')).filter(Boolean);
  if (process.env.NODE_ENV === 'production' && !frontendOrigins.length) throw new Error('FRONTEND_ORIGIN or VERCEL_FRONTEND_URL is required in production');
  const port = Number(process.env.PORT || 5000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535');
  return {
    port,
    frontendOrigins: frontendOrigins.length ? frontendOrigins : ['http://localhost:5173'],
  };
}

module.exports = { loadEnv };

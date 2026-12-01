const required = ['MONGO_URI', 'JWT_SECRET'];

function loadEnv() {
  const missing = required.filter((key) => !String(process.env[key] || '').trim());
  if (missing.length) throw new Error(`Missing required environment variable(s): ${missing.join(', ')}`);
  if (process.env.NODE_ENV === 'production' && !String(process.env.FRONTEND_ORIGIN || '').trim()) {
    throw new Error('FRONTEND_ORIGIN is required in production');
  }
  const port = Number(process.env.PORT || 5000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535');
  return {
    port,
    frontendOrigins: (process.env.FRONTEND_ORIGIN || 'http://localhost:5173').split(',').map((origin) => origin.trim()).filter(Boolean),
  };
}

module.exports = { loadEnv };

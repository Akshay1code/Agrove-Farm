require('dotenv').config()
let express = require('express')
let cors = require('cors')
const connectDB = require('./config/db.js')
let routesHelper = require('./routes/index.js')
let errorHandler = require('./middlewares/error.middleware.js')
let requestId = require('./middlewares/request-id.middleware.js')
const auditMiddleware = require('./middlewares/audit.middleware.js')
const mongoose = require('mongoose')
const { loadEnv } = require('./config/env.js')
const config = loadEnv()

let app = express()
app.disable('x-powered-by')
app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : false)
app.use(requestId)
app.use(express.json({ limit: '10mb' }));
// Database connection is opened only by start(), keeping app imports side-effect free.
app.get('/healthz', (req, res) => res.status(200).json({ status: true, service: 'agrove-backend', uptime: process.uptime() }))
app.get('/readyz', (req, res) => { const ready = mongoose.connection.readyState === 1; res.status(ready ? 200 : 503).json({ status: ready, database: ready ? 'connected' : 'unavailable' }) })
app.use(cors({ origin(origin, callback) { if (!origin || config.frontendOrigins.includes(origin)) return callback(null, true); return callback(new Error('Origin is not allowed by CORS')) }, credentials: true }))
app.use(auditMiddleware)
app.use('/farm',routesHelper)


app.use(errorHandler)
async function start() {
  await connectDB()
  const server = app.listen(config.port, () => console.log(`Agrove backend listening on port ${config.port}`))
  const shutdown = async (signal) => { console.log(`${signal} received; shutting down gracefully`); server.close(async () => { await mongoose.connection.close(false); process.exit(0) }); setTimeout(() => process.exit(1), 10000).unref() }
  process.once('SIGTERM', () => shutdown('SIGTERM'))
  process.once('SIGINT', () => shutdown('SIGINT'))
  return server
}
if (require.main === module) start().catch((error) => { console.error('Backend startup failed:', error.message); process.exit(1) })
module.exports = app

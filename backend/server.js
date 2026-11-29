require('dotenv').config()
let express = require('express')
let cors = require('cors')
const connectDB = require('./config/db.js')
let routesHelper = require('./routes/index.js')
let errorHandler = require('./middlewares/error.middleware.js')
let requestId = require('./middlewares/request-id.middleware.js')
const auditMiddleware = require('./middlewares/audit.middleware.js')
const PORT = process.env.PORT || 5000
if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required')

let app = express()
app.use(requestId)
app.use(express.json({ limit: '10mb' }));
connectDB()
const allowedOrigins = (process.env.FRONTEND_ORIGIN || 'http://localhost:5173').split(',').map((origin) => origin.trim())
app.use(cors({ origin: allowedOrigins, credentials: true }))
app.use(auditMiddleware)
app.use('/farm',routesHelper)


app.use(errorHandler)
if (require.main === module) app.listen(PORT,()=>console.log("Server is listening at PORT ", PORT))
module.exports = app

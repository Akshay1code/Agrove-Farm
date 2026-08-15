require('dotenv').config()
let express = require('express')
let cors = require('cors')
const connectDB = require('./config/db.js')
let routesHelper = require('./routes/index.js')

let app = express()
app.use(express.json());
connectDB()
app.use(cors())
app.use('/farm',routesHelper)
const PORT = process.env.PORT
app.listen(PORT,()=>console.log("Server is listening at PORT ", PORT))
require('dotenv').config()
let express = require('express')
let cors = require('cors')
const connectDB = require('./config/db.js')
let routesHelper = require('./routes/index.js')
let errorHandler = require('./middlewares/error.middleware.js')
const PORT = process.env.PORT

let app = express()
app.use(express.json());
connectDB()
app.use(cors({origin:"*"}))
app.use('/farm',routesHelper)


app.use(errorHandler)
app.listen(PORT,()=>console.log("Server is listening at PORT ", PORT))
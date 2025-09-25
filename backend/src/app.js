import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

// for json data 
app.use(express.json({limit: "16kb"}))
// for url
app.use(express.urlencoded({extended: true, limit: "16kb"}))
// local folder k configure korar jonno
app.use(express.static("public"))

app.use(cookieParser())


// routes import
import vehicleOwnerRouter from './Routes/vehicleOwner.routes.js'
import adminRouter from './Routes/admin.routes.js'
import adminAuthRouter from './Routes/auth.routes.js'

app.use("/api/v1/vehicle-owners", vehicleOwnerRouter)
app.use("/api/v1/admin", adminRouter)
app.use("/api/v1/admin/auth", adminAuthRouter)

export {app}
import dotenv from 'dotenv'
import { connectDB } from './DB/index.js'
import {app} from './app.js'
import {createdSuperAdminIfNotExisted} from './Utils/createSuperAdmin.js'


dotenv.config({
    path: './.env'
})

connectDB()
.then(() => {
    app.listen(process.env.PORT, () => {
        console.log("server is running at port:", process.env.PORT)
    })
})
.catch((error) => {
    console.log("mongoDB connection failed.", error)
})

await createdSuperAdminIfNotExisted()
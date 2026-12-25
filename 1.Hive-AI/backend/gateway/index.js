import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"
dotenv.config()

const port = process.env.PORT
const app = express()

app.use("/auth", proxy(process.env.AUTH_SERVICE_URL))

app.get("/",(req,res)=> {
    res.json({ message: "gateway server is running" })
})

app.listen(port,()=> {
    console.log(`gateway server started on port ${port}`)
} )
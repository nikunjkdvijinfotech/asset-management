const express = require("express")
const authRouters=require("../src/routes/auth.routes")


const app = express()
app.use(express.json())




app.use("/api/auth",authRouters)

module.exports=app

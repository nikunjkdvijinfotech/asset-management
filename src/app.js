const express = require("express")
const authRouters = require("../src/routes/auth.routes")
const projectCreated = require("../src/routes/project.routes")


const app = express()
app.use(express.json())




app.use("/api/auth", authRouters)

app.use("/api/project", projectCreated)


module.exports = app

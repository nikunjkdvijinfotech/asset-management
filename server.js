require("dotenv").config()
const app = require("../app")
const mongoose = require("../db/db")
mongoose();



app.listen(3000, () => {
    console.log("server started on port no. 3000...");
})
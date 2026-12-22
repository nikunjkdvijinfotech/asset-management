require("dotenv").config()
const app = require("./src/app")
const mongoose = require("./src/db/db")
mongoose();



app.listen(3000, () => {
    console.log("server started on port no. 3000...");
})
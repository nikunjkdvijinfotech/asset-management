const authcontroller = require("../controller/auth.controller");
const express = require("express")
const auth = require("../midlwer/auth.middlewer")
const routes = express.Router();




// all api routes


//  account create API
routes.post("/user", authcontroller.user)
routes.post("/admin", auth.user, auth.admin, authcontroller.admin)


// login
routes.post("/login", authcontroller.login)

//password update
routes.post("/updatePassword", auth.user, authcontroller.updatePassword)

// refresh token
routes.post("/refresh-token", authcontroller.refreshToken)


module.exports = routes;

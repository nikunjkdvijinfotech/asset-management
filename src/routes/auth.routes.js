const authcontroller=require("../controller/auth.controller");
const express=require("express")
const auth=require("../midlwer/auth.middlewer")
const routes = express.Router();




// all api routes

routes.post("/acoount",auth.user,authcontroller.account)


module.exports = routes;





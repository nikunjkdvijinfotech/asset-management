const express= require("express")
const route= express.Router()

const auth=require("../midlwer/auth.middlewer")
const Plan=require("../midlwer/plan.middlewer")
const createProject=require("../controller/project.controller")

route.post("/createProject",auth.user,Plan.projectPaln,createProject)

module.exports = route;



module.exports=route
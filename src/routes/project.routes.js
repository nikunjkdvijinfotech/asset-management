const express= require("express")
const route= express.Router()

const auth=require("../midlwer/auth.middlewer")
const Plan=require("../midlwer/plan.middlewer")

route.post("/createProject",auth.user,Plan.projectPaln)
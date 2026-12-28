const express = require("express")
const subcribModel = require("../modules/subscription.model")
const plans = require("../config/plans")
const projectModel = require("../modules/project.model")

// async function userPlan(userId) {

//     const sub = await subcribModel.findOne({
//         user: userId,
//         plan: "paid",
//         status: "active"
//     })
//     if (sub && (!sub.endDate || sub.endDate > new Date())) {
//         return { planName: "paid", limits: plans.paid, subscription: sub }
//     }
//     return { planName: "free", limits: plans.free, subscription: null }
// }

async function createProject(req, res) {
    try {

        const { name, description } = req.body
        if (!name) {
            return res.status(400).send({ message: "project name required" })
        }

        const sub = await subcribModel.findOne({
            user: req.user.id,
            plan: "paid",
            status: "active"
        })

        if (sub && (!sub.endDate || sub.endDate > new Date())) {

            const project = await projectModel.create({
                user: req.user.id,
                name,
                description,

            })
        }
        else {
            const project = await projectModel.create({
                user: req.user.id,
                name,
                description,

            })
        };
        return res.status(201).send({
            message: " project created.",
            plan: sub.plan,
            project
        })

        //         if (!isPaid) {
        // const  free= 
        //         }
    } catch (error) {
        return res.status(500).send({ message: "internerr error", error: error.message })
    }
}


module.exports = userPlan;

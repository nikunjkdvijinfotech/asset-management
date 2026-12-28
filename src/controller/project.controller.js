const express = require("express")
const subcribModel = require("../modules/subscription.model")
const plans = require("../config/plans")
const projectModel = require("../modules/project.model")


async function createProject(req, res) {
    try {

        const { name, description } = req.body
        if (!name) {
            return res.status(400).send({ message: "project name required" })
        }

        const project = await projectModel.create({
            user: req.user.id,
            name,
            description: description || ""
        });

        return res.status(201).send({
            message: "project created successfully.",
            plan: req.plan,
            project
        });
    }
    catch (error) {
        return res.status(500).send({ message: "internerr error", error: error.message })
    }
}


module.exports = createProject;

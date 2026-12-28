const plans = require("../config/plans")
const projectModel = require("../modules/project.model")
const subcribModel = require("../modules/subscription.model")

async function projectPaln(req, res, next) {


    try {
        const sub = await subcribModel.findOne({
            user: req.user.id,
            plan: "paid",
            status: "active"
        })


        if (sub && (!sub.endDate || sub.endDate > new Date())) {

            req.plan = "paid"
            return next()
        }

        const project = await projectModel.find({
            user: req.user.id,
        })
        if (project.length >= plans.free.maxprojects) {
            return res.status(403).send({ message: " you are not make new project , you can plan upgrade." })
        }
        req.plan = "free"
        next()

    }
    catch (error) {
        return res.status(500).send({ message: "internell error", error: error.message })
    }
}

module.exports={projectPaln}
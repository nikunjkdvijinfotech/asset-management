const plans = require("../config/plans")
const projectModel = require("../modules/project.model")
const subcribModel = require("../modules/subscription.model")

//check  plan

async function checkPlan(req, res, next) {

    try {
        const sub = await subcribModel.findOne({
            user: req.user.id,
            plan: "paid",
            status: "active"
        })


        if (sub && (!sub.endDate || sub.endDate > new Date())) {
            req.plan = "paid"
        }
        else {
            req.plan = "free"
        }
        next()
    }
    catch (error) {
        return res.status(500).send({ message: "internell error", error: error.message })
    }
}


// check limit
async function projectPaln(req, res, next) {

    try {

        if (req.plan == "paid") {
            return next();
        }

        const project = await projectModel.find({
            user: req.user.id
        })

        if (project.length >= plans.free.maxprojects) {
            return res.status(403).send({ message: "you are  not make new project ,you can plan upgrade" })
        }
    }
    catch (error) {
        return res.status(500).send({ message: "internell error", error: error.message })
    }
}

//check  storage limit

async function checkLimit(req, res, next) {

    const { projectid } = req.body;


    if (!projectid) {
        return res.status(400).send({ message: "project id required" })
    }
    if (!req.file) {
        return res.status(403).send({ message: "upload file required" })
    }

    const project = projectModel.findOne({
        _id: projectid,
        user: req.user.id
    })

    if (!project) {
        return res.status(404).send({ message: "project not found" })
    }
    req.project = project;

    if (req.paln == "paid") {
        return next()
    }
    if (req.file.size > plans.free.maxFilsize) {
        return res.status(400).send({ message: "Free plan ma max 10 MB file upload kari shakay." })
    }

   const userProjects = await projectModel.find({ user: req.user.id });
        let usedStorage = 0;
        for (const p of userProjects) {
            usedStorage += p.totalSize;
        }

        if (usedStorage + req.file.size > plans.free.maxTotalstorage) {
            return res.status(403).send({
                message: "Free 50 MB storage limit full thai gay che. Upgrade to paid plan."
            });
        }

        next();

}



module.exports = { checkPlan, projectPaln, checkLimit }
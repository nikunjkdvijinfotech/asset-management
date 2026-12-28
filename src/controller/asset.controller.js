const projectModel = require("../modules/project.model");

async function upload(req, res) {
    try {

        const { projectid } = req.body;

        if (!projectid) {
            return res.status(400).send({ message: "project id reqire" })
        }
        if (!req.file) {
            return res.status(400).send({ message: "file required" })
        }

        const project = await projectModel.findOne({
            _id: projectid,
            user: req.user.id
        })
        if (!project) {
            return res.status(400).send({ message: "project not found" })
        }


    } catch (error) {
        return res.status(500).send({ message: "interrnel error", error: error.message })
    }

}
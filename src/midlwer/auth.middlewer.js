const sessionModel = require("../modules/seesion.model");
const jwt = require("jsonwebtoken")

//user middlewer
async function user(req, res, next) {

    const tokens = req.headers.authorization;

    if (!tokens || !tokens.startsWith("Bearer ")) {
        return res.status(401).send({ message: "token required.." })
    }

    const token = tokens.substring(7);
    if (!token) {
        return res.status(401).send({ message: "token required.." })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_PRIVET_KEY)

        req.user = decoded;
        req.token = token;

        const session = await sessionModel.findOne({ token })

        if (!session || session.expiresAt < Date.now()) {
            return res.status(401).send({ message: "session is expired  or logout" })
        }
        next()
    }
    catch (error) {
        return res.status(500).send({ message: "internell error", error: error.message })
    }
}


//  admin middlewer

async function admin(req, res, next) {
    try {

        if (req.user.role !== "admin") {
            return res.status(401).send({ message: "you are not admin" })
        }
        next()
    }
    catch (error) {
        return res.status(500).send({ message: "internell error", error: error.message })
    }
}

module.exports = { user, admin };

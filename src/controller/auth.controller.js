const express = require("express");
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const userModel = require("../modules/user.model");
const sessionModel = require("../modules/seesion.model");



// user api
async function user(req, res) {

    const { name, email, password, role = "user" } = req.body

    if (!name || !email || !password) {
        return res.status(400).send({ message: "name, email and password are required." });
    }

    const isuseralredy = await userModel.findOne({
        $or: [
            { email: email },
            { name: name }
        ]
    })
    if (isuseralredy) {
        return res.status(401).send({ message: "user alredy register" })
    }

    const has = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        name,
        email,
        password: has,
        role,
    })
    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_PRIVET_KEY)

    res.status(200).send({
        message: "account created...",
        user: {
            name: user.name,
            email: user.email
        }, token
    })
}


//admin API
async function admin(req, res) {

    const { name, email, password, role = "admin" } = req.body

    if (!name || !email || !password) {
        return res.status(400).send({ message: "name, email and password are required." });
    }

    const isuseralredy = await userModel.findOne({
        $or: [
            { email: email },
            { name: name }
        ]
    })
    if (isuseralredy) {
        return res.status(401).send({ message: "user alredy register" })
    }

    const has = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        name,
        email,
        password: has,
        role,
    })
    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_PRIVET_KEY)

    res.status(200).send({
        message: "account created...",
        user: {
            name: user.name,
            email: user.email
        }, token
    })
}


// login api
async function login(req, res) {

    const { name, email, password } = req.body

    if (!password) {
        return res.status(400).send({ message: "password require..." })
    }

    const user = await userModel.findOne({
        $or: [
            { name },
            { email }
        ]
    })
    if (!user) {
        return res.status(400).send({ message: "you don`t have account" })
    }

    const isPassword = await bcrypt.compare(password, user.password)

    if (!isPassword) {
        return res.status(401).send({ message: "invalid password" })
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_PRIVET_KEY,
        { expiresIn: "2m" }
    )

    const refreshToken = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_REFRESH_KEY,
        { expiresIn: "7d" })

    await sessionModel.create({
        userId: user._id,
        token: token,
        refreshToken: refreshToken,
        expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000
    })
    return res.status(200).send({ message: "login ", token, refreshToken })


}

//password update
async function updatePassword(req, res) {
    try {

        const { newPassword, oldPassword } = req.body

        if (!newPassword || !oldPassword) {
            return res.status(401).send({ message: "oldPassword and newPassword required." })
        }

        const user = await userModel.findById(req.user.id);

        if (!user) {
            return res.status(404).send({ message: "user not found." });
        }


        const ismatch = await bcrypt.compare(oldPassword, user.password)
        if (!ismatch) {
            return res.status(401).send({ message: "old password incorrect..." })
        }


        const newpassword = await bcrypt.hash(newPassword, 10)

        user.password = newpassword;
        await user.save();
        return res.status(200).send({ message: "password updated successfully..." })

    } catch (error) {
        return res.status(500).send({ message: "internel error", error: error.message })
    }


}
//refresh token

async function refreshToken(req, res) {
    try {

        const { token } = req.body;

        if (!token) {
            return res.status(400).send({ message: "refreshToken required..." })
        }

        const decoded = jwt.verify(token, process.env.JWT_REFRESH_KEY)

        const session = await sessionModel.findOne({
            refreshToken: token,
            userId: decoded.id
        })
        if (!session || session.expiresAt < Date.now()) {
            return res.status(400).send({ message: "refreshToken expires..." })

        }
        const newToken = jwt.sign({
            id: decoded.id,
            role: decoded.role
        }, process.env.JWT_PRIVET_KEY, { expiresIn: "2m" })

        session.token = newToken
        await session.save()

        return res.status(200).send({ message: "token created sucsessfully...", token: newToken })

    }
    catch (error) {
        return res.status(500).send({ message: "internel error.", error: error.message })

    }
}

module.exports = { user, admin, login, updatePassword, refreshToken }
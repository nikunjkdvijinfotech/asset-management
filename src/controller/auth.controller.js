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
        { expiresIn: "1D" }
    )

    const refreshToken = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_REFRESH_KEY,
        { expiresIn: "7d" })

  await  sessionModel.create({
        userId: user._id,
        token: token,
        refreshToken: refreshToken,
        expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000
    })
    return res.status(200).send({ message: "login ", token, refreshToken })


}

module.exports = { user, admin, login }
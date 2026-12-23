const express = require("express");
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const userModel = require("../modules/user.model");


async function account(req, res) {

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

module.exports = { account }
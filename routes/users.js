const express = require("express");
const router = express.Router();

const { checkBody } = require("../modules/checkBody");
const bcrypt = require("bcrypt");
const uid2 = require("uid2");
const User = require("../models/users");

/* signIn */
router.post("/signin", async (req, res) => {
    if (!checkBody(req.body, ["email", "password"])) {
        return res.json({ result: false, error: "Missing or empty fields" });
    }

    try {
        const user = await User.findOne({ email: req.body.email });

        if (!user) {
            return res.json({ result: false, error: "Invalid credentials" });
        }

        const isPasswordValid = bcrypt.compareSync(req.body.password, user.password);

        if (!isPasswordValid) {
            return res.json({ result: false, error: "Invalid credentials" });
        }

        res.json({
            result: true,
            token: user.token,
        });

    } catch (error) {
        console.error("Sign in error:", error);
        res.json({ result: false, error: "An error occurred during sign in" });
    }
});

/* signUp */
router.post("/signup", async (req, res) => {
    if (!checkBody(req.body, ["email", "password"])) {
        return res.json({ result: false, error: "Missing or empty fields" });
    }

    const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailFormat.test(req.body.email)) {
        return res.json({ result: false, error: "Invalid email format" });
    }

    try{
        const existingUser = await User.findOne ({ email: req.body.email })

        if (existingUser) {
            return res.json({ result: false, error: "User already exists" });
        }

        const hash = bcrypt.hashSync(req.body.password, 10);
        const newUser = new User({
            email: req.body.email,
            password: hash,
            token: uid2(32), //Pas de token du coup ? Dans la version corrigée ya pas
            favorites:[],
        })

        const savedUser = await newUser.save();
        return res.json({result: true, token: savedUser.token});

    } catch (error) {
        console.error("Sign up error:", error);
        res.json({ result: false, error: "An error occurred during sign up" });
    }
});



module.exports = router;
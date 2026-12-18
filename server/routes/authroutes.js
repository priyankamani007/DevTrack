const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

function createToken(userId) {
    return jwt.sign({ sub: userId.toString() }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });
}

function publicUser(user) {
    return {
        id: user._id,
        name: user.name,
        email: user.email,
    };
}

router.post("/register", async (req, res) => {
    const body = req.body || {};
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = body.password;

    if (!name || !email || typeof password !== "string") {
        return res.status(400).json({ message: "Name, email, and password are required." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: "Enter a valid email address." });
    }

    if (password.length < 8) {
        return res.status(400).json({ message: "Password must be at least 8 characters." });
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: passwordHash });

        return res.status(201).json({
            token: createToken(user._id),
            user: publicUser(user),
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "An account with this email already exists." });
        }
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: "Please check your name and email." });
        }

        console.error("Registration failed:", error);
        return res.status(500).json({ message: "Unable to create your account right now." });
    }
});

router.post("/login", async (req, res) => {
    const body = req.body || {};
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = body.password;

    if (!email || typeof password !== "string" || !password) {
        return res.status(400).json({ message: "Email and password are required." });
    }

    try {
        const user = await User.findOne({ email }).select("+password");
        const passwordMatches = user && await bcrypt.compare(password, user.password);

        if (!passwordMatches) {
            return res.status(401).json({ message: "Email or password is incorrect." });
        }

        return res.status(200).json({
            token: createToken(user._id),
            user: publicUser(user),
        });
    } catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({ message: "Unable to sign in right now." });
    }
});

router.get("/me", authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("name email");
        if (!user) {
            return res.status(401).json({ message: "This account is no longer available." });
        }
        return res.status(200).json({ user: publicUser(user) });
    } catch (error) {
        console.error("Session lookup failed:", error);
        return res.status(500).json({ message: "Unable to verify your session right now." });
    }
});

module.exports = router;

const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
    const authorization = req.headers.authorization || "";
    const token = authorization.startsWith("Bearer ")
        ? authorization.slice(7)
        : "";

    if (!token) {
        return res.status(401).json({ message: "Authentication is required." });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if (typeof payload.sub !== "string") {
            return res.status(401).json({ message: "Invalid or expired session." });
        }

        req.userId = payload.sub;
        return next();
    } catch {
        return res.status(401).json({ message: "Invalid or expired session." });
    }
}

module.exports = authenticateToken;

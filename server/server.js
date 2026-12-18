const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

console.log("Using DNS:", dns.getServers());

const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authroutes");
const taskRoutes = require("./routes/taskroutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Test API
app.get("/", (req, res) => {
    res.json({
        message: "DevTrack API is running!"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET must be set in the server environment.");
        process.exit(1);
    }

    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();

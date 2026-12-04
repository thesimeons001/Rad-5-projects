import express from "express";
import studentRoutes from "./routes/studentRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Student Management API is running"
    });
});

app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);

app.use(errorHandler);

export default app;
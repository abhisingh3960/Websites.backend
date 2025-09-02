import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import layoutRoutes from "./routes/layoutRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb+srv://abhishekumar7225:Abhianu3960@cluster0.pwm8cfh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB error", err));

// Routes
app.use("/api/layout", layoutRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

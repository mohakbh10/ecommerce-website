import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes";
import testRoutes from "./routes/testRoutes";
import prisma from "./db";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes); // ← our signup & login
app.use("/api", testRoutes);

app.get("/", (req, res) => res.send("Server is running 🚀"));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

// src/routes/testRoutes.ts
import express from "express";
import { getTest } from "../controllers/testController";

const router = express.Router();

// GET /api/test -> runs getTest controller
router.get("/test", getTest);

export default router;

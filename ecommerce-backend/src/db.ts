// src/db.ts
import dotenv from "dotenv";
dotenv.config(); // Load env variables first

import { PrismaClient } from "@prisma/client/edge";
import { withAccelerate } from "@prisma/extension-accelerate";

const prisma = new PrismaClient().$extends(withAccelerate());

export default prisma;

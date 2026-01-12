import "dotenv/config";
import cors from "cors";
import express from "express";

import router from "./router";
import { connectDB } from "./config/db";
import { corsConfig } from "./config/cors";

connectDB()

const app = express()

/** Cors */
app.use(cors(corsConfig))

/** Read form data */
app.use(express.json())
 
/** Routes */
app.use("/", router)

export default app
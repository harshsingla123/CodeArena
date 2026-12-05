import express from "express";
import { executeCode } from "../controller/codeController.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/execute", protectRoute, executeCode);

export default router;

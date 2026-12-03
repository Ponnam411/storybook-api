import { Router } from "express";
import rootRouter from "../routes/index.js";

const router = Router();

router.use("/", rootRouter);

export default router;
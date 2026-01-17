import { Router } from "express";
import betController from "./controllers/betController.js";

const router = Router();

router.use("/bet", betController);

export default router;

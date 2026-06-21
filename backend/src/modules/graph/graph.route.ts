import { Router } from "express";
import { GraphController } from "./graph.controller";
import { asyncHandler } from "../../middlewares/asyncHandler";

const router = Router();

const controller = new GraphController();

router.get("/", asyncHandler(controller.getGraph.bind(controller)));

router.get("/path", asyncHandler(controller.getPath.bind(controller)));

export default router;

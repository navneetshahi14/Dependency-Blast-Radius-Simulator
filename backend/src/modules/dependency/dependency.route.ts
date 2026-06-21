import { Router } from "express";
import { DependencyController } from "./dependency.controller";
import { validate } from "../../middlewares/validate.middleware";
import { createDependencySchema } from "./dependency.validation";
import { asyncHandler } from "../../middlewares/asyncHandler";

const router = Router();

const controller = new DependencyController();

router.post(
  "/",
  validate(createDependencySchema as any),
  asyncHandler(controller.create.bind(controller)),
);

router.get("/", asyncHandler(controller.getAll.bind(controller)));

router.delete("/:id", asyncHandler(controller.delete.bind(controller)));

export default router;

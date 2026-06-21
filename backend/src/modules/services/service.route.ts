import { Router } from "express";
import { ServiceController } from "./service.controller";
import { asyncHandler } from "../../middlewares/asyncHandler";
import { validate } from "../../middlewares/validate.middleware";
import { createServiceSchema, updateServiceSchema } from "./service.validators";

const router = Router();
const controller = new ServiceController();

router.post(
  "/",
  validate(createServiceSchema as any),
  asyncHandler(controller.create.bind(controller)),
);
router.get("/", asyncHandler(controller.getAll.bind(controller)));

router.get("/:id", asyncHandler(controller.getById.bind(controller)));

router.patch(
  "/:id",
  validate(updateServiceSchema as any),
  asyncHandler(controller.update.bind(controller)),
);

router.delete("/:id", asyncHandler(controller.delete.bind(controller)));

export default router;

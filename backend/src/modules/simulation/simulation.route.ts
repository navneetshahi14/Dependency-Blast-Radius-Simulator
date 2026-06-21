import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { runSimulationSchema } from "./simulation.validation";
import { asyncHandler } from "../../middlewares/asyncHandler";
import { SimulationController } from "./simulation.controller";

const router = Router();
const controller = new SimulationController();

router.post(
    "/",
    validate(runSimulationSchema as any),
    asyncHandler(
        controller.run.bind(
            controller
        )
    )
)

router.get(
    "/",
    asyncHandler(
        controller.getHistory.bind(
            controller
        )
    )
)

router.get(
    "/:id",
    asyncHandler(
        controller.getById.bind(
            controller
        )
    )
)

export default router;
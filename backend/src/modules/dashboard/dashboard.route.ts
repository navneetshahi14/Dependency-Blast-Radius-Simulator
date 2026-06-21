import { Router } from "express";
import { DashboardController } from "./dashboard.controller";
import { asyncHandler } from "../../middlewares/asyncHandler";

const router = Router();

const controller = new DashboardController()

router.get(
    "/overview",
    asyncHandler(
        controller.getOverview.bind(
            controller
        )
    )
)

export default router
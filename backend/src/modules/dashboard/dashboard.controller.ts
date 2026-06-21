import { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { DashboardService } from "./dashboard.service";

const dashboardService = new DashboardService();

export class DashboardController {
  async getOverview(req: Request, res: Response) {
    const overview = await dashboardService.getOverview();

    res.json(
      new ApiResponse(200, overview, "Dashboard overview fetched successfully"),
    );
  }
}

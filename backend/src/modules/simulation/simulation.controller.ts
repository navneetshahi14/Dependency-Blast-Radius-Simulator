import { Request, Response } from "express";
import { SimulationService } from "./simulation.service";
import { ApiResponse } from "../../utils/ApiResponse";

const simulationService = new SimulationService();

export class SimulationController {
  async run(req: Request, res: Response) {
    const {failedServices} = req.body
    const result = await simulationService.runSimulation(
      failedServices
    );

    res
      .status(200)
      .json(new ApiResponse(200, result, "Simulation Compeleted successfully"));
  }

  async getHistory(req: Request, res: Response) {
    const history = await simulationService.getSimulationHistory();

    res.json(
      new ApiResponse(200, history, "Simulation history fetched successfully"),
    );
  }

  async getById(req: Request, res: Response) {
    const simulation = await simulationService.getSimulationById(
      req.params.id as any,
    );

    res.json(
      new ApiResponse(200, simulation, "Simulation fetched successfully"),
    );
  }
}

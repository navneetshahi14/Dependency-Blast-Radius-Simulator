import { Request, Response } from "express";
import { DependencyService } from "./dependency.service";
import { ApiResponse } from "../../utils/ApiResponse";

const dependencyService = new DependencyService();

export class DependencyController {
  async create(req: Request, res: Response) {
    const { sourceId, targetId } = req.body;

    const dependency = await dependencyService.createDependency(
      sourceId,
      targetId,
    );

    res
      .status(201)
      .json(
        new ApiResponse(201, dependency, "Dependency created successfully"),
      );
  }

  async getAll(req: Request, res: Response) {
    const dependencies = await dependencyService.getDependencies();

    res.json(
      new ApiResponse(200, dependencies, "Dependencies fetched successfully"),
    );
  }

  async delete(req: Request, res: Response) {
    await dependencyService.deleteDependency(req.params.id as any);

    res.json(new ApiResponse(200, null, "Dependency deleted successfully"));
  }
}

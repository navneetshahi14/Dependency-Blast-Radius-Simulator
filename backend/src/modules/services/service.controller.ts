import { Request, Response } from "express";
import { ServiceService } from "./service.service";
import { ApiResponse } from "../../utils/ApiResponse";

const serviceService = new ServiceService();

export class ServiceController {
  async create(req: Request, res: Response) {
    const service = await serviceService.createService(req.body);

    res
      .status(201)
      .json(new ApiResponse(201, service, "Service created successfully"));
  }

  async getAll(req: Request, res: Response) {
    const services = await serviceService.getAllService({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      search: req.query.search as string,
    });

    res.json(new ApiResponse(200, services, "Services fetched successfully"));
  }

  async getById(req: Request, res: Response) {
    const service = await serviceService.getServiceById(req.params.id as any);

    res.json(new ApiResponse(200, service, "Service fetched successfully"));
  }

  async update(req: Request, res: Response) {
    const service = await serviceService.updateService(
      req.params.id as any,
      req.body,
    );

    res.json(new ApiResponse(200, service, "Service updated successfully"));
  }

  async delete(req: Request, res: Response) {
    await serviceService.deleteService(req.params.id as any);

    res.json(new ApiResponse(200, null, "Service deleted successfully"));
  }
}

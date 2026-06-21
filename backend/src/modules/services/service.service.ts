import { ApiError } from "../../utils/ApiError";
import { ServiceRepository } from "./service.repository";
import { CreateServiceDto, getServiceQuery } from "./service.types";

export class ServiceService {
  private repository = new ServiceRepository();

  async createService(data: CreateServiceDto) {
    return this.repository.create(data);
  }

  async getAllService(query: getServiceQuery) {
    return this.repository.findAll(query);
  }

  async getServiceById(id: string) {
    const service = await this.repository.findById(id);

    if (!service) throw new ApiError(404, "Service not found");

    return service;
  }

  async updateService(id: string, data: any) {
    await this.getServiceById(id);

    return this.repository.update(id, data);
  }

  async deleteService(id: string) {
    await this.getServiceById(id);

    return this.repository.delete(id);
  }
}

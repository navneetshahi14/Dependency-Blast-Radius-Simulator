import { hasPath } from "../../algorithms/cycleDetection";
import { buildForwardGraph, buildgraph } from "../../algorithms/graphBuilder";
import { ApiError } from "../../utils/ApiError";
import { DependencyRepository } from "./dependency.repository";

export class DependencyService {
  private repository = new DependencyRepository();

  async createDependency(sourceId: string, targetId: string) {
    if (sourceId === targetId) {
      throw new ApiError(400, "Service cannot depend on itself");
    }

    const existing = await this.repository.findBySourceAndTarget(
      sourceId,
      targetId,
    );

    if (existing) {
      throw new ApiError(400, "Dependency already exists");
    }

    const dependencies = await this.repository.findRawDependencies();

    const graph = buildForwardGraph(dependencies);

    const cycleExists = hasPath(graph, targetId, sourceId);

    if (cycleExists) {
      throw new ApiError(400, "Circular dependency detected");
    }

    return this.repository.create(sourceId, targetId);
  }

  async getDependencies() {
    return this.repository.findAll();
  }

  async deleteDependency(id: string) {
    const dependency = await this.repository.findById(id);

    if (!dependency) {
      throw new ApiError(404, "Dependency not found");
    }

    await this.repository.delete(id);
  }
}

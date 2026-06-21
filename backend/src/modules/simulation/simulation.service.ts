import { buildReverseGraph } from "../../algorithms/graphBuilder";
import { dfs } from "../../algorithms/dfs";
import { calculateMaxDepth } from "../../algorithms/depthCalculator";
import { calculateSeverity } from "../../algorithms/severityCalculator";

import { DependencyRepository } from "../dependency/dependency.repository";
import { SimulationRepository } from "./simulation.respository";
import { ServiceRepository } from "../services/service.repository";

import { io } from "../../../server";

export class SimulationService {
  private dependencyRepository = new DependencyRepository();

  private simulationRepository = new SimulationRepository();

  private serviceRepository = new ServiceRepository();

  async runSimulation(failedServices: string[]) {
    const dependencies = await this.dependencyRepository.findRawDependencies();

    const graph = buildReverseGraph(dependencies);

    const impactedSet = new Set<string>();

    let maxDepth = 0;

    for (const failedService of failedServices) {
      const visited = dfs(graph, failedService);

      visited.delete(failedService);

      visited.forEach((service) => impactedSet.add(service));

      maxDepth = Math.max(maxDepth, calculateMaxDepth(graph, failedService));
    }

    const impactedServices = [...impactedSet];

    const blastRadius = impactedServices.length;

    const severityScore = calculateSeverity(blastRadius, maxDepth);

    const failedServiceDetails =
      await this.serviceRepository.findByIds(failedServices);

    const impactedServicesDetails =
      await this.serviceRepository.findByIds(impactedServices);

    const simulation = await this.simulationRepository.create({
      failedServices,
      impactedServices,
      blastRadius,
      severityScore,
    });

    io.emit("simulation-completed", simulation);

    return {
      simulationId: simulation.id,
      failedServices: failedServiceDetails,
      impactedServices: impactedServicesDetails,
      blastRadius,
      severityScore,
    };
  }

  async getSimulationHistory() {
    return this.simulationRepository.findAll();
  }

  async getSimulationById(id: string) {
    return this.simulationRepository.findById(id);
  }
}

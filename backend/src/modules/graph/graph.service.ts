import { findDependencyPath } from "../../algorithms/dependencyPathFinder";
import { buildForwardGraph } from "../../algorithms/graphBuilder";
import { prisma } from "../../config/prisma";
import { ApiError } from "../../utils/ApiError";

export class GraphService {
  async getGraph() {
    const [services, dependencies] = await Promise.all([
      prisma.service.findMany(),
      prisma.dependency.findMany(),
    ]);

    const nodes = services.map((service, index) => ({
      id: service.id,
      type: "serviceNode",
      data: {
        id: service.id,
        label: service.name,
        status: service.status,
        criticality: service.criticality,
        owner: service.owner,
      },

      position: {
        x: 0,
        y: 0,
      },
    }));

    const edges = dependencies.map((dependency) => ({
      id: dependency.id,
      source: dependency.sourceId,
      target: dependency.targetId,
      animated: true,
      type: "smoothstep",
    }));

    return { nodes, edges };
  }

  async getDependencyPath(source: string, target: string) {
    const dependencies = await prisma.dependency.findMany();

    const graph = buildForwardGraph(dependencies);

    const path = findDependencyPath(graph, source, target);

    if (!path) {
      throw new ApiError(404, "No dependency path found");
    }

    const services = await prisma.service.findMany({
      where: {
        id: {
          in: path,
        },
      },
    });

    return path.map((id) => services.find((service) => service.id === id));
  }
}

import { prisma } from "../../config/prisma";

interface CreateSimulationInput {
  failedServices: string[];
  impactedServices: string[];
  blastRadius: number;
  severityScore: number;
}

export class SimulationRepository {
  async create(data: CreateSimulationInput) {
    return prisma.simulation.create({
      data,
    });
  }

  async findAll() {
    return prisma.simulation.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: string) {
    return prisma.simulation.findUnique({
      where: {
        id,
      },
    });
  }
}

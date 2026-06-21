import { prisma } from "../../config/prisma";

export class DashboardRepository {
  async getServiceCountByStatus(status: any) {
    return prisma.service.count({
      where: {
        status,
      },
    });
  }

  async getTotalServices() {
    return prisma.service.count();
  }

  async getTotalDependencies() {
    return prisma.dependency.count();
  }

  async getTotalSimulations() {
    return prisma.simulation.count();
  }

  async getAverageSeverity() {
    return prisma.simulation.aggregate({
      _avg: {
        severityScore: true,
      },
    });
  }
}

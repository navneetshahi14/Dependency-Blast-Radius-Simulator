import { ServiceStatus } from "../../generated/prisma/enums";
import { DashboardRepository } from "./dashboard.repository";

export class DashboardService {
  private repository = new DashboardRepository();

  async getOverview() {
    const [
      healthyServices,
      degradedServices,
      failedServices,
      totalServices,
      totalDependencies,
      totalSimulations,
      averageSeverity,
    ] = await Promise.all([
      this.repository.getServiceCountByStatus(ServiceStatus.HEALTHY),

      this.repository.getServiceCountByStatus(ServiceStatus.DEGRADED),

      this.repository.getServiceCountByStatus(ServiceStatus.FAILED),
      this.repository.getTotalServices(),
      this.repository.getTotalDependencies(),
      this.repository.getTotalSimulations(),
      this.repository.getAverageSeverity(),
    ]);

    return {
      healthyServices,
      degradedServices,
      failedServices,
      totalServices,
      totalDependencies,
      totalSimulations,
      averageSeverity: Math.round(averageSeverity._avg.severityScore ?? 0),
    };
  }
}

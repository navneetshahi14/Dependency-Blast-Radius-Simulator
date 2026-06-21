import RunSimulationCard from "@/components/simulation/RunSimulationCard";

import SimulationResultCard from "@/components/simulation/SimulationResultCard";

import FailedServicesList from "@/components/simulation/FailedServicesList";

import ImpactedServicesList from "@/components/simulation/ImpactedServicesList";

import { serviceService } from "@/services/service.service";

export default async function SimulationPage() {
  const data = await serviceService.getServices();

  return (
    <div className="space-y-8 p-8">
      <RunSimulationCard services={data.services} />

      <SimulationResultCard />

      <FailedServicesList />

      <ImpactedServicesList />
    </div>
  );
}

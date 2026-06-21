import CreateDependencyCard from "@/components/dependency/CreateDependencyCard";

import DependencyTable from "@/components/dependency/DependencyTable";

import { serviceService } from "@/services/service.service";

import { dependencyService } from "@/services/dependency.service";

export default async function DependenciesPage() {
  const services = await serviceService.getServices();

  const dependencies = await dependencyService.getDependencies();

  return (
    <div className="space-y-8 p-8">
      <CreateDependencyCard services={services.services} />

      <DependencyTable dependencies={dependencies} />
    </div>
  );
}

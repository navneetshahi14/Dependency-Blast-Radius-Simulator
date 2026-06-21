import AddServiceDialog from "@/components/service/AddServiceDialog";
import ServiceTable from "@/components/service/ServiceTable";

import { serviceService } from "@/services/service.service";

export default async function ServicesPage() {
  const data = await serviceService.getServices();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Services</h1>
      <AddServiceDialog />

      <ServiceTable services={data.services} />
    </div>
  );
}

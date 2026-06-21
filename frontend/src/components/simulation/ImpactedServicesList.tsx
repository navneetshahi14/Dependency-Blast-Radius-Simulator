"use client";

import { useSimulationStore } from "@/store/simulation.store";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ImpactedServicesList() {
  const result = useSimulationStore((state) => state.result);

  if (!result) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Impacted Services</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {result.impactedServices.map((service) => (
          <div key={service.id} className="border rounded-lg p-3 bg-orange-50">
            🟠 {service.name}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

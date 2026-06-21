"use client";

import { useSimulationStore } from "@/store/simulation.store";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DependencyPathPanel() {
  const path = useSimulationStore((state) => state.dependencyPath);

  if (path.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dependency Path</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {path.map((service, index) => (
          <div key={service.id}>
            {service.name}

            {index !== path.length - 1 && <div>↑</div>}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

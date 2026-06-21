"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useSimulationStore } from "@/store/simulation.store";

export default function SimulationResultCard() {
  const result = useSimulationStore((state) => state.result);

  if (!result) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Simulation Result</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          Blast Radius:
          <span className="font-bold ml-2">{result.blastRadius}</span>
        </div>

        <div>
          Severity Score:
          <span className="font-bold ml-2">{result.severityScore}</span>
        </div>
      </CardContent>
    </Card>
  );
}

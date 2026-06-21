"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";

import { simulationService } from "@/services/simulation.service";

import { useSimulationStore } from "@/store/simulation.store";

import { toast } from "sonner";

interface Props {
  services: {
    id: string;
    name: string;
  }[];
}

export default function RunSimulationCard({ services }: Props) {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const setResult = useSimulationStore((state) => state.setResult);

  async function handleRun() {
    if (!selectedService) {
      toast.error("Please select a service");
      return;
    }

    try {

        console.log(selectedService)
      const result = await simulationService.runSimulation([selectedService]);

      setResult(result);

      toast.success("Simulation completed");
    } catch {
      toast.error("Simulation failed");
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Run Simulation</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <Select value={selectedService} onValueChange={(val) => setSelectedService(val)}>
          <SelectTrigger>
            <SelectValue placeholder="Select failed service" />
          </SelectTrigger>

          <SelectContent>
            {services.map((service) => (
              <SelectItem key={service.id} value={service.id}>
                {service.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button className="w-full" onClick={handleRun}>
          Run Simulation
        </Button>
      </CardContent>
    </Card>
  );
}

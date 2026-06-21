/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { simulationService } from "@/services/simulation.service";
import { useSimulationStore } from "@/store/simulation.store";

interface Props {
  services: {
    id: string;
    name: string;
  }[];
}

export default function SimulationPanel({
  services,
}: Props) {

  const [selectedService,
    setSelectedService] =
      useState("");

  const {
    setFailedServices,
    setImpactedServices,
  } = useSimulationStore();

  const runSimulation =
    async () => {

      if (!selectedService)
        return;

      const result =
        await simulationService
          .runSimulation([
            selectedService,
          ]);

      setFailedServices(
        result.failedServices.map(
          (s: any) => s.id
        )
      );

      setImpactedServices(
        result.impactedServices.map(
          (s: any) => s.id
        )
      );
    };

  return (
    <div className="p-4 bg-white rounded-xl shadow">

      <select
        className="border p-2 w-full"
        value={selectedService}
        onChange={(e) =>
          setSelectedService(
            e.target.value
          )
        }
      >

        <option value="">
          Select Service
        </option>

        {services.map((service) => (
          <option
            key={service.id}
            value={service.id}
          >
            {service.name}
          </option>
        ))}

      </select>

      <button
        className="mt-4 w-full bg-black text-white p-2 rounded"
        onClick={
          runSimulation
        }
      >
        Run Simulation
      </button>

    </div>
  );
}
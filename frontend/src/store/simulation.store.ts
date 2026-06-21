import { create } from "zustand";

interface ServiceInfo {
  id: string;
  name: string;
}

interface SimulationResult {
  simulationId: string;

  failedServices: ServiceInfo[];

  impactedServices: ServiceInfo[];

  blastRadius: number;

  severityScore: number;
}

interface ServiceInfo {
  id: string;
  name: string;
}

interface SimulationState {
  result: SimulationResult | null;

  dependencyPath: ServiceInfo[];

  setResult: (result: SimulationResult) => void;

  setDependencyPath: (path: ServiceInfo[]) => void;
}

export const useSimulationStore = create<SimulationState>((set) => ({
  result: null,

  setResult: (result) =>
    set({
      result,
    }),

  dependencyPath: [],

  setDependencyPath: (dependencyPath) =>
    set({
      dependencyPath,
    }),
}));

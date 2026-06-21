import { api } from "./api";

export const simulationService = {
  async runSimulation(failedServices: string[]) {
    console.log("failedService", failedServices);
    const response = await api.post("/simulation", {
      failedServices,
    });

    return response.data.data;
  },

  async getHistory() {
    const response = await api.get("/simulation");

    return response.data.data;
  },
};

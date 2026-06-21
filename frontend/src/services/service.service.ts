import { api } from "./api";

export const serviceService = {
  async getServices(page = 1, limit = 12, search = "") {
    const response = await api.get("/services", {
      params: {
        page,
        limit,
        search,
      },
    });

    return response.data.data;
  },

  async createService(data: {
    name: string;
    owner?: string;
    criticality: number;
  }) {
    const response = await api.post("/services", data);
    console.log(response)

    return response.data.data;
  },

  async deleteService(id: string) {
    return api.delete(`/services/${id}`);
  },

  async updateService(
    id: string,
    data: {
      name?: string;
      owner?: string;
      criticality?: number;
    },
  ) {
    const response = await api.patch(`/services/${id}`, data);

    return response.data.data;
  },
};

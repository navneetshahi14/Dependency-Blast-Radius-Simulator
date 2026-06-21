import { api } from "./api";

export const graphService = {
  async getGraph() {
    const response = await api.get("/graph");

    return response.data.data;
  },

  async getPath(source: string, target: string) {
    const response = await api.get("/graph/path", {
      params: {
        source,
        target,
      },
    });

    return response.data.data;
  },
};

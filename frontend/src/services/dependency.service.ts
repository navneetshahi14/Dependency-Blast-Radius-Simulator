import { api } from "./api";

export const dependencyService = {

  async getDependencies() {

    const response =
      await api.get("/dependencies");

    return response.data.data;
  },

  async createDependency(
    sourceId: string,
    targetId: string
  ) {

    const response =
      await api.post(
        "/dependencies",
        {
          sourceId,
          targetId,
        }
      );

    return response.data.data;
  },

  async deleteDependency(
    id: string
  ) {

    await api.delete(
      `/dependencies/${id}`
    );

  },
};
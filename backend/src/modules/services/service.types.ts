export interface CreateServiceDto {
  name: string;
  description?: string;
  owner?: string;
  criticality?: number;
}

export interface UpdateServiceDto {
  name?: string;
  description?: string;
  owner?: string;
  criticality?: number;
}

export interface getServiceQuery {
  page?: number;
  limit?: number;
  search?: string;
}

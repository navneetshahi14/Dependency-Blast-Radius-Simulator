import { z } from "zod";

export const createServiceSchema = z.object({
  name: z.string().min(1, "Service name is required"),
  description: z.string().optional(),
  owner: z.string().optional(),
  criticality: z.number().int().min(1).max(5).default(1),
});

export const updateServiceSchema = createServiceSchema.partial();

import { z } from "zod";

export const runSimulationSchema = z.object({
  failedServices: z.array(z.uuid()).min(1),
});

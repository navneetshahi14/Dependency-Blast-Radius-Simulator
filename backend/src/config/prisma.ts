// import { PrismaClient } from '../generated/prisma';

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import ENV from "./ENV";

const adapter = new PrismaPg({
  connectionString: ENV.DATABASE_URL!,
});

export const prisma = new PrismaClient({
  adapter,
});

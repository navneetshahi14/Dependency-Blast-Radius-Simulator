import { prisma } from "../../config/prisma";
import { Prisma } from "../../generated/prisma/client";
import {
  CreateServiceDto,
  getServiceQuery,
  UpdateServiceDto,
} from "./service.types";

export class ServiceRepository {
  async create(data: CreateServiceDto) {
    return prisma.service.create({
      data,
    });
  }

  async findAll({ page = 1, limit = 10, search }: getServiceQuery) {
    const skip = (page - 1) * limit;

    const where: Prisma.ServiceWhereInput = {
      ...(search && {
        name: {
          contains: search,
          mode: "insensitive",
        },
      }),
    };

    const [services, total] = await Promise.all([
      prisma.service.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.service.count({
        where,
      }),
    ]);

    return {
      services,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string) {
    return prisma.service.findUnique({
      where: {
        id,
      },
    });
  }

  async update(id: string, data: UpdateServiceDto) {
    return prisma.service.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string) {
    return prisma.service.delete({
      where: {
        id,
      },
    });
  }

  async findByIds(ids: string[]) {
    return prisma.service.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }
}

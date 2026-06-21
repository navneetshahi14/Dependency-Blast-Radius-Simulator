import { prisma } from "../../config/prisma";

export class DependencyRepository {
  async create(sourceId: string, targetId: string) {
    return prisma.dependency.create({
      data: {
        sourceId,
        targetId,
      },
      include: {
        source: true,
        target: true,
      },
    });
  }

  async findAll() {
    return prisma.dependency.findMany({
      include: {
        source: true,
        target: true,
      },
    });
  }

  async findRawDependencies() {
    return prisma.dependency.findMany();
  }

  async findBySourceAndTarget(sourceId: string, targetId: string) {
    return prisma.dependency.findUnique({
      where: {
        sourceId_targetId: {
          sourceId,
          targetId,
        },
      },
    });
  }

  async delete(id: string) {
    return prisma.dependency.delete({
      where: {
        id,
      },
    });
  }

  async findById(id: string) {
    return prisma.dependency.findUnique({
      where: {
        id,
      },
    });
  }
}

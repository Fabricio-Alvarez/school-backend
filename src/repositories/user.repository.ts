import { prisma } from "../prisma/client";

export const userRepository = {
  findByUsername(username: string) {
    return prisma.user.findUnique({ where: { username } });
  },
  findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },
};

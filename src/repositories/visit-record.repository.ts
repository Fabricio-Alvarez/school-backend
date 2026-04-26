import { prisma } from "../prisma/client";

type VisitInput = {
  identificationNumber: string;
  firstName: string;
  middleName?: string;
  firstLastName: string;
  secondLastName?: string;
  fullName?: string;
  visitReason: string;
};

export const visitRecordRepository = {
  findAll(order: "asc" | "desc") {
    return prisma.visitRecord.findMany({ orderBy: { entryDateTime: order } });
  },
  findById(id: string) {
    return prisma.visitRecord.findUnique({ where: { id } });
  },
  create(data: VisitInput) {
    return prisma.visitRecord.create({ data });
  },
  update(id: string, data: VisitInput) {
    return prisma.visitRecord.update({ where: { id }, data });
  },
  remove(id: string) {
    return prisma.visitRecord.delete({ where: { id } });
  },
};

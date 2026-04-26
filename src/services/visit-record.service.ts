import { buildExcel, buildPdf } from "../utils/export-builders";
import { visitRecordRepository } from "../repositories/visit-record.repository";
import { AppError } from "../utils/app-error";

type VisitPayload = {
  identificationNumber: string;
  firstName: string;
  middleName?: string;
  firstLastName: string;
  secondLastName?: string;
  fullName?: string;
  visitReason: string;
};

export const visitRecordService = {
  list(order: "asc" | "desc") {
    return visitRecordRepository.findAll(order);
  },
  async getById(id: string) {
    const visit = await visitRecordRepository.findById(id);
    if (!visit) {
      throw new AppError("No se encontró el registro solicitado.", 404);
    }
    return visit;
  },
  create(payload: VisitPayload) {
    return visitRecordRepository.create(payload);
  },
  async update(id: string, payload: VisitPayload) {
    await this.getById(id);
    return visitRecordRepository.update(id, payload);
  },
  async remove(id: string) {
    await this.getById(id);
    return visitRecordRepository.remove(id);
  },
  async exportExcel(order: "asc" | "desc") {
    const visits = await this.list(order);
    if (!visits.length) {
      throw new AppError("No hay registros para exportar.", 400);
    }
    return buildExcel(visits);
  },
  async exportPdf(order: "asc" | "desc") {
    const visits = await this.list(order);
    if (!visits.length) {
      throw new AppError("No hay registros para exportar.", 400);
    }
    return buildPdf(visits);
  },
};

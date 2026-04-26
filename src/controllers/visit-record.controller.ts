import { Request, Response } from "express";
import { visitRecordService } from "../services/visit-record.service";

export const visitRecordController = {
  async list(req: Request, res: Response) {
    const { order } = req.query as { order: "asc" | "desc" };
    const visits = await visitRecordService.list(order);
    return res.json(visits);
  },
  async getById(req: Request, res: Response) {
    const visit = await visitRecordService.getById(String(req.params.id));
    return res.json(visit);
  },
  async create(req: Request, res: Response) {
    const payload = req.body;
    const visit = await visitRecordService.create(payload);
    return res.status(201).json({ message: "Registro guardado correctamente.", data: visit });
  },
  async update(req: Request, res: Response) {
    const payload = req.body;
    const visit = await visitRecordService.update(String(req.params.id), payload);
    return res.json({ message: "Registro actualizado correctamente.", data: visit });
  },
  async remove(req: Request, res: Response) {
    await visitRecordService.remove(String(req.params.id));
    return res.json({ message: "Registro eliminado correctamente." });
  },
  async exportExcel(req: Request, res: Response) {
    const { order } = req.query as { order: "asc" | "desc" };
    const file = await visitRecordService.exportExcel(order);
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=visit-report.xlsx");
    return res.send(file);
  },
  async exportPdf(req: Request, res: Response) {
    const { order } = req.query as { order: "asc" | "desc" };
    const file = await visitRecordService.exportPdf(order);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=visit-report.pdf");
    return res.send(file);
  },
};

import { Router } from "express";
import { visitRecordController } from "../controllers/visit-record.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { orderQuerySchema, visitIdParamsSchema, visitPayloadSchema } from "../utils/validators";

export const visitRecordRouter = Router();

visitRecordRouter.use(authMiddleware);
visitRecordRouter.get("/export/excel", validate(orderQuerySchema, "query"), visitRecordController.exportExcel);
visitRecordRouter.get("/export/pdf", validate(orderQuerySchema, "query"), visitRecordController.exportPdf);
visitRecordRouter.get("/", validate(orderQuerySchema, "query"), visitRecordController.list);
visitRecordRouter.get("/:id", validate(visitIdParamsSchema, "params"), visitRecordController.getById);
visitRecordRouter.post("/", validate(visitPayloadSchema), visitRecordController.create);
visitRecordRouter.put(
  "/:id",
  validate(visitIdParamsSchema, "params"),
  validate(visitPayloadSchema),
  visitRecordController.update,
);
visitRecordRouter.delete("/:id", validate(visitIdParamsSchema, "params"), visitRecordController.remove);

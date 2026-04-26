import { Router } from "express";
import { peopleController } from "../controllers/people.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { identificationParamsSchema } from "../utils/validators";

export const peopleRouter = Router();

peopleRouter.get(
  "/lookup/:identificationNumber",
  authMiddleware,
  validate(identificationParamsSchema, "params"),
  peopleController.lookup,
);

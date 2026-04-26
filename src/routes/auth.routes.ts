import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { loginRateLimit } from "../middlewares/rate-limit.middleware";
import { validate } from "../middlewares/validate.middleware";
import { loginSchema } from "../utils/validators";

export const authRouter = Router();

authRouter.post("/login", loginRateLimit, validate(loginSchema), authController.login);
authRouter.get("/me", authMiddleware, authController.me);
authRouter.post("/logout", authMiddleware, authController.logout);

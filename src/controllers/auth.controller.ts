import { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { AuthRequest } from "../middlewares/auth.middleware";

export const authController = {
  async login(req: Request, res: Response) {
    const { username, password } = req.body;
    const response = await authService.login(username, password);
    return res.json(response);
  },
  async me(req: AuthRequest, res: Response) {
    const user = await authService.me(req.user!.userId);
    return res.json(user);
  },
  async logout(_req: Request, res: Response) {
    return res.json({ message: "Sesión cerrada correctamente." });
  },
};

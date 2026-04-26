import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import { env } from "../config/env";
import { userRepository } from "../repositories/user.repository";
import { AppError } from "../utils/app-error";

export const authService = {
  async login(username: string, password: string) {
    const user = await userRepository.findByUsername(username);
    if (!user) {
      throw new AppError("Usuario o contraseña incorrectos.", 401);
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      throw new AppError("Usuario o contraseña incorrectos.", 401);
    }

    const options: SignOptions = { expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"] };
    const token = jwt.sign({ userId: user.id, username: user.username }, env.jwtSecret, options);

    return { token, user: { id: user.id, username: user.username } };
  },
  async me(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError("Debe iniciar sesión para continuar.", 401);
    }
    return { id: user.id, username: user.username };
  },
};

import "dotenv/config";

export const env = {
  port: Number(process.env.PORT ?? 4000),
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
  jwtSecret: process.env.JWT_SECRET ?? "unsafe-dev-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "8h",
};

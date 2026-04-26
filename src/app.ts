import express from "express";
import cors from "cors";
import helmet from "helmet";
import hpp from "hpp";
import { env } from "./config/env";
import { authRouter } from "./routes/auth.routes";
import { peopleRouter } from "./routes/people.routes";
import { visitRecordRouter } from "./routes/visit-record.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

export const app = express();

app.use(cors({ origin: env.clientOrigin }));
app.use(helmet());
app.use(hpp());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRouter);
app.use("/api/people", peopleRouter);
app.use("/api/visit-records", visitRecordRouter);

app.use(errorMiddleware);

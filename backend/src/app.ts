import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/env";
import { apiRouter } from "./routes";
import { errorHandler, notFoundHandler } from "./middleware/error";

export const app = express();

app.disable("x-powered-by");
// Behind a hosting proxy (Render, Railway, Heroku, Nginx…) trust the first
// hop so rate limiting keys on the real client IP instead of the proxy's.
if (env.nodeEnv === "production") app.set("trust proxy", 1);
app.use(
  helmet({
    // The API only serves JSON; no inline scripts / assets are injected.
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      // Same-origin / curl / server-to-server requests have no Origin.
      if (!origin) return callback(null, true);
      if (env.nodeEnv !== "production") return callback(null, true);
      if (env.corsOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use("/api", apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);

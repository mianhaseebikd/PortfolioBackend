import express from 'express';
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import publicRoutes from "./routes/public.routes.js";
import { errorHandler, notFound } from "./middlewares/error.middleware.js";

// Configuration of .env 
dotenv.config();

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "*")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  const requestOrigin = req.headers.origin;
  const isWildcard = allowedOrigins.includes("*");
  let originHeader = allowedOrigins[0] || "*";

  if (isWildcard) {
    originHeader = requestOrigin || "*";
  } else if (requestOrigin && allowedOrigins.includes(requestOrigin)) {
    originHeader = requestOrigin;
  }

  res.header("Vary", "Origin");
  res.header("Access-Control-Allow-Origin", originHeader);
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization, x-admin-token");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Credentials", "true");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Portfolio API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/public", publicRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

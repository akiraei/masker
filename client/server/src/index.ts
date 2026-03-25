import "module-alias/register";
import { addAliases } from "module-alias";
import path from "path";
addAliases({
  "@services": path.join(__dirname, "services"),
  "@routes": path.join(__dirname, "routes"),
  "@types": path.join(__dirname, "types"),
  "@utils": path.join(__dirname, "utils"),
});

import env from "dotenv";
env.config();
console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("ALLOW_DOMAIN:", process.env.ALLOW_DOMAIN);

import express from "express";
import { Request, Response, NextFunction } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { createRouter } from "@routes";
import { ErrorWithStatusCode, convertBody } from "@utils";

import { askOcrToGoogleVisionApi, askToOpenAI, signIn } from "@services";

const ALLOW_DOMAIN = process.env.ALLOW_DOMAIN || "";

const whitelist = [ALLOW_DOMAIN];
const corsOptions = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  origin: (origin: any, callback: any) => {
    if (!origin || whitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(convertBody);

// Start server
app.listen(PORT, () => {
  const router = createRouter({ askOcrToGoogleVisionApi, askToOpenAI, signIn });

  app.use(
    (
      err: ErrorWithStatusCode,
      req: Request,
      res: Response,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      next: NextFunction
    ) => {
      console.log("🔥 전역 오류 핸들러 실행됨!"); // ✅ 전역 에러 핸들러가 실행되는지 확인
      console.error("🔥 서버 오류 발생:", err.stack);
      res
        .status(err.statusCode || 500)
        .json({ message: err.message, error: err });
    }
  );

  app.use("/", router);
  console.log(`Server running on port ${PORT}`);
});

export default app;

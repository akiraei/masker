import express from "express";
import { wrapAsync } from "@utils";
import { authenticateToken } from "@utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createRouter = (services: { [key: string]: any }) => {
  const router = express.Router();

  router.get(
    "/",
    wrapAsync((req, res) => res.send("Welcome to the masker API"))
  );

  router.post(
    "/ocr",
    authenticateToken,
    wrapAsync(async (req, res) => {
      const { imageBase64 } = req.body;
      const result = await services.askOcrToGoogleVisionApi(imageBase64);
      res.json(result);
    })
  );

  router.post(
    "/openai",
    authenticateToken,
    wrapAsync(async (req, res) => {
      const { preference, resume } = req.body;
      const result = await services.askToOpenAI({ preference, resume });
      res.json(result);
    })
  );

  router.post(
    "/login",
    wrapAsync(async (req, res) => {
      const { email, password } = req.body;
      const { accessToken, refreshToken } = await services.signIn(
        email,
        password
      );
      // 쿠키에 저장 (HTTPOnly + Secure)
      res.cookie("accessToken", accessToken, {
        httpOnly: true, // JS 접근 불가 (XSS 방지)
        secure: process.env.NODE_ENV === "production", // HTTPS에서만 전송
        sameSite: "strict", // CSRF 방지
        maxAge: 15 * 60 * 1000, // 15분 만료
      });

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // HTTPS에서만 전송
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7일 만료
      });

      res.send("Login successful");
    })
  );

  router.get("/check-token", authenticateToken, (req, res) => {
    res.status(200).json({ message: "Token is valid" });
  });

  return router;
};

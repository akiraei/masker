import { Response, NextFunction } from "express";
import { verifyAccessToken, verifyRefreshToken, getAccessToken } from "./jwt";
import { ErrorWithStatusCode } from "@utils";
import { AuthenticatedRequest, User } from "@types";

export const authenticateToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies.accessToken; // HTTPOnly 쿠키에서 가져오기
  const refreshToken = req.cookies.refreshToken;

  try {
    if (!token) {
      throw new ErrorWithStatusCode("No token provided", 401);
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded as {
      id: User["id"];
      email: User["email"];
    };
    return next();
  } catch (err: unknown) {
    // TODO: 나중에는 refreshToken을 자동 처리하지 말고 따로 API를 만들어서 처리하기
    if (refreshToken) {
      try {
        const payload = verifyRefreshToken(refreshToken) as {
          id: User["id"];
          email: User["email"];
        };

        const newAccessToken = getAccessToken({
          id: payload.id,
          email: payload.email,
        });

        res.cookie("accessToken", newAccessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 15 * 60 * 1000,
        });

        req.user = payload;
        return next();
      } catch (err: unknown) {
        return next(err);
      }
    }

    return next(err);
  }
};

import { User } from "@types";
import jwt from "jsonwebtoken";

// 환경 변수에서 JWT 비밀키 불러오기
const ACCESS_SECRET = process.env.ACCESS_SECRET || "your_access_secret";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "your_refresh_secret";

export const getAccessToken = (user: {
  id: User["id"];
  email: User["email"];
}) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    ACCESS_SECRET,
    { expiresIn: "15m" } // 15분 만료
  );
};

export const getRefreshToken = (user: {
  id: User["id"];
  email: User["email"];
}) => {
  return jwt.sign(
    {
      id: user.id,
    },
    REFRESH_SECRET,
    { expiresIn: "7d" } // 7일 만료
  );
};

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, ACCESS_SECRET);

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, REFRESH_SECRET);

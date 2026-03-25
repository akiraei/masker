import { Request, Response, NextFunction } from "express";

export const convertBody = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const body = req.body as Record<string, unknown>;

  const result = Object.entries(body).reduce(
    (acc: Record<string, unknown>, [key, value]) => {
      if (key.indexOf("At") > -1) {
        acc[key] = new Date(value as string);
      } else {
        acc[key] = value;
      }
      return acc;
    },
    {}
  );

  req.body = result;

  return next();
};

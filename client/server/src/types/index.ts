import { Request } from "express";

export * from "@masker/types";

export type AuthenticatedRequest = Request & {
  user?: {
    id: string;
    email: string;
  };
};

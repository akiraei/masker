export * from "./parse_strings";
export * from "./authenticate_middleware";
export * from "./jwt";
export * from "./convert_body_middleware";

export class ErrorWithStatusCode extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const wrapAsync =
  (fn: (req: any, res: any, next: any) => Promise<any>) =>
  (req: any, res: any, next: any) => {
    return fn(req, res, next).catch((err: Error) => {
      next(err);
    });
  };

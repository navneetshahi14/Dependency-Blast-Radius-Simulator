import { AnyZodObject } from "zod/v3";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";

export const validate =
  (schema: AnyZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      throw new ApiError(400, result.error.issues[0].message);
    }

    req.body = result.data;

    next();
  };

import { NextFunction, Request, Response } from "express";
import AppError from "../lib/error";
import logger from "../lib/logger";

export const addAccess = (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log('req',req.body);
    
    return res.json("access grand")
  } catch (error: unknown) {
    if (error instanceof AppError) {
      logger.error(error.message); //! exception logger
      return res
        .status(error.statusCode) //! exception response
        .json({
          message: error.message,
          success: false,
          code: error.statusCode,
        });
    }
  }
};

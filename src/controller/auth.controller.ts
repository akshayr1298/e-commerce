import { NextFunction, Request, Response } from "express";
import AppError from "../lib/error";
import logger from "../lib/logger";
import authService from "../service/auth.service";
import statusCodes from "../lib/statusCode";

export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  try {
    const response = await authService.signup(req.body);
    return res.status(statusCodes.CREATED).json({
      //* success response
      message: "Account registed successfully",
      success: true,
      code: 201,
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
    });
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

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    const response = await authService.login(email, password);
    return res.status(statusCodes.OK).json({
      //* success response
      message: "Login successfully",
      success: true,
      code: 200,
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
    });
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

export const adminLogIn = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    const response = await authService.adminLogin(email, password);
    return res.status(statusCodes.OK).json({
      message: "Login successfully",
      success: true,
      code: 200,
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
    });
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

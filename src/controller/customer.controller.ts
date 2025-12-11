import { NextFunction, Response } from "express";
import AppError from "../lib/error";
import logger from "../lib/logger";
import statusCodes from "../lib/statusCode";
import customerService from "../service/customer.service";
import { AuthenticatedRequest } from "../@types/request";
export const addAddress = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<Response | void>  => {
  try {
    const { userId, newAccessToken } = req.user;
    const response = await customerService.addAddress(userId, req.body);
    return res.status(statusCodes.CREATED).json({
      //* success response
      message: "Address create successfully",
      success: true,
      code: 201,
      data: response,
      accessToken: newAccessToken,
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

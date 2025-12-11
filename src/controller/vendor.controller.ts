import { NextFunction, Response } from "express";
import AppError from "../lib/error";
import vendorService from "../service/vendor.service";
import statusCodes from "../lib/statusCode";
import { AuthenticatedRequest, Query } from "../@types/request";

export const addCategories = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { newAccessToken } = req.user;
    const { name, slug } = req.body;
    const response = await vendorService.addCategories(name, slug);
    return res.status(statusCodes.CREATED).json({
      message: "category added successfully",
      success: true,
      code: 201,
      data: response,
      accessToken: newAccessToken,
    });
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        message: error.message,
        success: false,
        code: error.statusCode,
      });
    }
  }
};

export const addBrands = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { newAccessToken } = req.user;
    const { name, description } = req.body;
    const response = await vendorService.addBrands(name, description);
    return res.status(statusCodes.CREATED).json({
      message: "brand added successfully",
      success: true,
      code: 201,
      data: response,
      accessToken: newAccessToken,
    });
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        message: error.message,
        success: false,
        code: error.statusCode,
      });
    }
  }
};

export const getBrands = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { newAccessToken } = req.user;
    const { search } = req.query as unknown as Query;
    const response = await vendorService.getBrands(search);
    return res.status(statusCodes.OK).json({
      message: "brand fetch successfully",
      success: true,
      code: 200,
      data: response,
      accessToken: newAccessToken,
    });
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        message: error.message,
        success: false,
        code: error.statusCode,
      });
    }
  }
};

export const getCategores = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { newAccessToken } = req.user;
    const { search } = req.query as unknown as Query;
    const response = await vendorService.getCategories(search);
    return res.status(statusCodes.OK).json({
      message: "categories fetch successfully",
      success: true,
      code: 200,
      data: response,
      accessToken: newAccessToken,
    });
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        message: error.message,
        success: false,
        code: error.statusCode,
      });
    }
  }
};

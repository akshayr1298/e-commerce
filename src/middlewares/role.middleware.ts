import { NextFunction, Request, Response } from "express";
import statusCodes from "../lib/statusCode";
import logger from "../lib/logger";
import { RoleKey } from "../utils/role/role.enum";
import { AuthenticatedRequest } from "../@types/request";

const roleAccess = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as AuthenticatedRequest).user;
    if (user?.role !== RoleKey.SUPERADMIN) {
      logger.error("Access Denied");
      return res
        .status(statusCodes.FORBIDDEN)
        .json({ message: "Access Denied" });
    }
    next();
  } catch (error: any) {
    logger.error(error.message);
    next(error);
  }
};

export default roleAccess;

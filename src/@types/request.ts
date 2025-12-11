import { Request } from "express";

interface AuthenticatedUser {
  userId: number;
  email: string;
  role: string;
  iat?: number; // issued at
  exp?: number; // expiry time
  newAccessToken?: string;
}

export interface Query {
  search: string;
}

export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}

export interface ParamsRequest extends Request {
  id: string | number;
}

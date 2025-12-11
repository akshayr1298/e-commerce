import jwt from "jsonwebtoken";
import config from "../config/env";

export interface TokenResult {
  accessToken: string;
  refreshToken: string;
}

export const generateTokens = <T extends object>(payload: T): TokenResult => {
  const secret = config.jwtSecret;
  const accessToken = jwt.sign(payload, secret, { expiresIn: "15m" });
  const refreshToken = jwt.sign(payload, secret, { expiresIn: "5d" });

  return { accessToken, refreshToken };
};

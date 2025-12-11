import {
  BadRequestError,
  ServerError,
  UnauthorizedError,
} from "../lib/error/error";
import AppError from "../lib/error";
import { authInterface } from "../@types/auth";
import queries from "../utils/queries/queries";
import pool from "../config/database";
import { comparePassword, hashPassword } from "../utils/password";
import logger from "../lib/logger";
import { QueryResult } from "pg";
import { generateTokens, TokenResult } from "../utils/token";

const authService = {
  async signup(
    data: authInterface
  ): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const { first_name, last_name, email, password, phone_no, userRole } =
        data;
      const userExistQuery: string = queries.userExist;
      const userExist = await pool.query(userExistQuery, [email]);
      const { user_exists } = userExist.rows[0];
      if (user_exists) {
        throw new BadRequestError(
          `This email ${email} is already registered try another email`
        );
      }
      const createRolequery: string = queries.createRole;
      const insertUserQuery: string = queries.insertUser;
      const createRole = await pool.query(createRolequery, [userRole]);
      const role = createRole.rows[0];
      const hashedPassword = await hashPassword(password);
      const users = await pool.query(insertUserQuery, [
        role.id,
        first_name,
        last_name,
        email,
        hashedPassword,
        phone_no,
      ]);

      logger.info(`user registered successfully userId: ${users.rows[0].id}`);
      let payload = {
        userId: users.rows[0].id,
        email: users.rows[0].email,
        role: users.rows[0].role,
      };
      const token: TokenResult = generateTokens(payload);

      return {
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
      };
    } catch (error: unknown) {
      if (error instanceof AppError) {
        throw error;
      } else {
        logger.error(`Error: ${error}`);
        throw new ServerError();
      }
    }
  },

  async login(
    email: string,
    password: string
  ): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const loginQuery: string = queries.authlogin;
      type UserCredentials = {
        id: string;
        email: string;
        password: string;
        role: string;
        is_active: boolean;
      };
      const result: QueryResult<UserCredentials> = await pool.query(
        loginQuery,
        [email]
      );
      const user: UserCredentials = result.rows[0];
      if (!user) {
        throw new UnauthorizedError("Invalid credential");
      }
      const checkPassword: Boolean = await comparePassword(
        password,
        user.password
      );
      if (!checkPassword) {
        throw new UnauthorizedError("Invalid credential");
      }
      if (!user.is_active) {
        throw new UnauthorizedError(
          "Account is inactive. Please contact support."
        );
      }
      logger.info(`User login successful | userId: ${user.id}`);
      let payload = {
        userId: user.id,
        email: user.email,
        role: user.role,
      };
      const token: TokenResult = generateTokens(payload);

      return {
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
      };
    } catch (error: unknown) {
      if (error instanceof AppError) {
        throw error;
      } else {
        logger.error(`Error: ${error}`);
        throw new ServerError();
      }
    }
  },

  async adminLogin(
    email: string,
    password: string
  ): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const loginQuery: string = queries.adminlogin;
      type UserCredentials = {
        id: string;
        email: string;
        password: string;
        role: string;
        is_active: boolean;
      };
      const result: QueryResult<UserCredentials> = await pool.query(
        loginQuery,
        [email]
      );
      const user: UserCredentials = result.rows[0];
      if (!user) {
        throw new UnauthorizedError("Invalid credential");
      }
      const checkPassword: Boolean = await comparePassword(
        password,
        user.password
      );
      if (!checkPassword) {
        throw new UnauthorizedError("Invalid credential");
      }
      if (!user.is_active) {
        throw new UnauthorizedError(
          "Account is inactive. Please contact support."
        );
      }
      logger.info(`User login successful | userId: ${user.id}`);
      let payload = {
        userId: user.id,
        email: user.email,
        role: user.role,
      };
      const token: TokenResult = generateTokens(payload);

      return {
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
      };
    } catch (error: unknown) {
      if (error instanceof AppError) {
        throw error;
      } else {
        logger.error(`Error: ${error}`);
        throw new ServerError();
      }
    }
  },
};

export default authService;

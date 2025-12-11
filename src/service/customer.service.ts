import queries from "../utils/queries/queries";
import AppError from "../lib/error";
import { ServerError } from "../lib/error/error";
import pool from "../config/database";
import logger from "../lib/logger";


const customerService = {
  async addAddress(id: number, data: any) {
    try {
      const {
        address_type,
        receivers_name,
        receivers_phone,
        house_name,
        pin_code,
        street,
        state,
        country,
        description,
        is_default,
      } = data;
      const addAddressQuery: string = queries.addAddress;
      const address = await pool.query(addAddressQuery, [
        id,
        address_type,
        receivers_name ?? null,
        receivers_phone ?? null,
        house_name,
        pin_code,
        street,
        state,
        country,
        description ?? null,
        is_default,
      ]);
      return address.rows[0];
    } catch (error: unknown) {
      if (error instanceof AppError) {
        throw error;
      } else {
        logger.error("Error",error);
        throw new ServerError();
      }
    }
  },
};

export default customerService;

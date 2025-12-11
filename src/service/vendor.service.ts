import logger from "../lib/logger";
import AppError from "../lib/error";
import { BadRequestError, ServerError } from "../lib/error/error";
import queries from "../utils/queries/queries";
import pool from "../config/database";

const vendorService = {
  async addCategories(name: string, slug: string) {
    try {
      const categoryExistQuery: string = queries.categoryExist;
      const categoryExist = await pool.query(categoryExistQuery, [name]);
      const { category_exist } = categoryExist.rows[0];
      if (category_exist) {
        throw new BadRequestError(`category ${name} is already exist`);
      }
      const addCategoriesQuery: string = queries.addCategories;
      const categories = await pool.query(addCategoriesQuery, [name, slug]);
      return categories?.rows[0];
    } catch (error: unknown) {
      if (error instanceof AppError) {
        throw error;
      } else {
        logger.error("Error", error);
        throw new ServerError();
      }
    }
  },

  async addBrands(name: string, description: string) {
    try {
      const brandExistQuery: string = queries.brandExist;
      const brandExist = await pool.query(brandExistQuery, [name]);
      const { brand_exist } = brandExist.rows[0];
      if (brand_exist) {
        logger.error(`Error: Brand ${name} is already exist`);
        throw new BadRequestError(`Brand ${name} is already exist`);
      }
      const addBrandsQuery: string = queries.addBrands;
      const brands = await pool.query(addBrandsQuery, [
        name,
        description ?? null,
      ]);
      return brands?.rows[0];
    } catch (error: unknown) {
      if (error instanceof AppError) {
        throw error;
      } else {
        logger.error(`Error: ${error}`);
        throw new ServerError();
      }
    }
  },

  async getBrands(search: string) {
    try {
      const getBrandsQuery: string = queries.getBrands;
      //* const brands = await pool.query(getBrandsQuery, [`%${search}%`]);
      const brands = await pool.query(getBrandsQuery, [search]);
      return brands.rows[0];
    } catch (error: unknown) {
      if (error instanceof AppError) {
        throw error;
      } else {
        logger.error(`Error: ${error}`);
        throw new ServerError();
      }
    }
  },

  async getCategories(search: string) {
    try {
      const getCategoriesQuery: string = queries.getCategores;
      //* const brands = await pool.query(getBrandsQuery, [`%${search}%`]);
      const categories = await pool.query(getCategoriesQuery, [search]);
      return categories.rows[0];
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

export default vendorService;

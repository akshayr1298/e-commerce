import {
  addBrands,
  addCategories,
  getBrands,
} from "../controller/vendor.controller";
import { RequestHandler, Router } from "express";

/**
 * @constant {express.Router}
 */
const router: Router = Router();

//* POST REQUEST
router.post("/categories", addCategories as RequestHandler);
router.post("/brands", addBrands as RequestHandler);

//* GET REQUEST
router.get("/brands", getBrands as RequestHandler);

/**
 * @export {express.Router}
 */
export default router;

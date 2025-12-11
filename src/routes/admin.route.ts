import roleAccess from "../middlewares/role.middleware";
import { addAccess } from "../controller/admin.controller";
import {Router } from "express";

/**
 * @constant {express.Router}
 */
const router: Router = Router();

router.post("/add-access",roleAccess, addAccess );

/**
 * @export {express.Router}
 */
export default router;


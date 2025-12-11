import { addAddress } from "../controller/customer.controller";
import { RequestHandler, Router } from "express";

/**
 * @constant {express.Router}
 */
const router: Router = Router();

router.post("/address", addAddress as RequestHandler);

/**
 * @export {express.Router}
 */
export default router;

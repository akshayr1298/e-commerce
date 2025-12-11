import { adminLogIn, login, signup } from "../controller/auth.controller";
import { Router } from "express";

/**
 * @constant {express.Router}
 */
const router: Router = Router();

router.post("/signup", signup); // registeration api
router.post("/login", login);
router.post("/admin/login", adminLogIn);

/**
 * @export {express.Router}
 */
export default router;

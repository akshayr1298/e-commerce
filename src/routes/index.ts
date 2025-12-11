import express from "express";
import authRouter from "./auth.route";
import customerRoute from "./customer.route";
import auth from "../middlewares/auth.middleware";
import adminRouter from "../routes/admin.route";
import vendorRouter from "../routes/vendor.route";
/**
 * @export
 * @param {express.Application} app
 */

export function init(app: express.Application) {
  const router: express.Router = express.Router();
  app.use("/auth", authRouter);
  app.use("/customer", auth, customerRoute);
  app.use("/admin", auth, adminRouter);
  app.use("/vendor", auth, vendorRouter);
  app.use(router);
}

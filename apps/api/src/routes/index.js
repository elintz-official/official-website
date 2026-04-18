import { Router } from "express";
import adminRoutes from "../modules/admin/admin.routes.js";
import publicRoutes from "../modules/public/public.routes.js";

const router = Router();

router.use("/", publicRoutes);
router.use("/admin", adminRoutes);

export default router;

import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import {
  createProductController,
  dashboard,
  deleteApplication,
  deleteEventController,
  deleteJob,
  deleteProductController,
  listApplications,
  listEvents,
  listJobs,
  listProducts,
  listTable,
  login,
  reviewApplication,
  updateEventController,
  updateProductController
} from "./admin.controller.js";
import {
  applicationReviewSchema,
  eventUpdateSchema,
  loginSchema,
  productSchema,
  productUpdateSchema
} from "./admin.schema.js";

const router = Router();

router.post("/login", validate(loginSchema), login);
router.get("/dashboard", requireAuth, dashboard);
router.get("/events", requireAuth, listEvents);
router.patch("/events/:id", requireAuth, validate(eventUpdateSchema), updateEventController);
router.delete("/events/:id", requireAuth, deleteEventController);
router.get("/products", requireAuth, listProducts);
router.post("/products", requireAuth, validate(productSchema), createProductController);
router.patch("/products/:id", requireAuth, validate(productUpdateSchema), updateProductController);
router.delete("/products/:id", requireAuth, deleteProductController);
router.get("/jobs", requireAuth, listJobs);
router.delete("/jobs/:id", requireAuth, deleteJob);
router.get("/job-applications", requireAuth, listApplications);
router.patch("/job-applications/:id/review", requireAuth, validate(applicationReviewSchema), reviewApplication);
router.delete("/job-applications/:id", requireAuth, deleteApplication);
router.get("/contacts", requireAuth, listTable("contact_submissions"));
router.get("/careers", requireAuth, listTable("career_applications"));
router.get("/support-tickets", requireAuth, listTable("support_tickets"));
router.get("/purchase-inquiries", requireAuth, listTable("purchase_inquiries"));

export default router;

import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { uploadResume } from "../../middleware/upload.js";
import { validate } from "../../middleware/validate.js";
import {
  careerSchema,
  contactSchema,
  eventSchema,
  jobApplicationSchema,
  jobPostingSchema,
  purchaseInquirySchema,
  supportSchema
} from "./public.schema.js";
import {
  createCareer,
  createJobApplicationController,
  createContact,
  createEventController,
  createJobPostingController,
  createPurchaseInquiryController,
  createSupportTicketController,
  getEvents,
  getJobDetails,
  getJobs,
  getProducts
} from "./public.controller.js";

const router = Router();

router.get("/health", (req, res) => res.json({ ok: true }));
router.get("/events", getEvents);
router.get("/jobs", getJobs);
router.get("/jobs/:id", getJobDetails);
router.get("/products", getProducts);

router.post("/contact", validate(contactSchema), createContact);
router.post("/careers/apply", validate(careerSchema), createCareer);
router.post("/jobs/:id/apply", uploadResume.single("resume"), validate(jobApplicationSchema), createJobApplicationController);
router.post("/purchase-inquiries", validate(purchaseInquirySchema), createPurchaseInquiryController);
router.post("/support-tickets", validate(supportSchema), createSupportTicketController);

router.post("/admin/events", requireAuth, validate(eventSchema), createEventController);
router.post("/admin/jobs", requireAuth, validate(jobPostingSchema), createJobPostingController);

export default router;

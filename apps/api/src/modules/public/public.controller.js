import { asyncHandler } from "../../utils/asyncHandler.js";
import {
  createEvent,
  createJobApplication,
  createJobPosting,
  getJobById,
  insertCareer,
  insertContact,
  insertPurchaseInquiry,
  insertSupportTicket,
  listEvents,
  listJobs,
  listProducts
} from "./public.service.js";

export const createContact = asyncHandler(async (req, res) => {
  res.status(201).json(await insertContact(req.validatedBody));
});

export const createCareer = asyncHandler(async (req, res) => {
  res.status(201).json(await insertCareer(req.validatedBody));
});

export const createPurchaseInquiryController = asyncHandler(async (req, res) => {
  res.status(201).json(await insertPurchaseInquiry(req.validatedBody));
});

export const createSupportTicketController = asyncHandler(async (req, res) => {
  res.status(201).json(await insertSupportTicket(req.validatedBody));
});

export const getEvents = asyncHandler(async (req, res) => {
  res.json(await listEvents());
});

export const getJobs = asyncHandler(async (req, res) => {
  res.json(await listJobs());
});

export const getProducts = asyncHandler(async (req, res) => {
  res.json(await listProducts());
});

export const getJobDetails = asyncHandler(async (req, res) => {
  const job = await getJobById(req.params.id);

  if (!job) {
    return res.status(404).json({ message: "Job posting not found" });
  }

  res.json(job);
});

export const createJobApplicationController = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Resume file is required" });
  }

  res.status(201).json(await createJobApplication(req.params.id, req.validatedBody, req.file));
});

export const createEventController = asyncHandler(async (req, res) => {
  res.status(201).json(await createEvent(req.validatedBody));
});

export const createJobPostingController = asyncHandler(async (req, res) => {
  res.status(201).json(await createJobPosting(req.validatedBody));
});

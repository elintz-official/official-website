import { db } from "../../config/db.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import {
  createProduct,
  deleteEvent,
  deleteJobApplication,
  deleteJobPosting,
  deleteProduct,
  getDashboardStats,
  listEventsForAdmin,
  listActiveJobs,
  listActiveProducts,
  listJobApplications,
  loginAdmin,
  updateEvent,
  updateJobApplicationReview,
  updateProduct
} from "./admin.service.js";

export const login = asyncHandler(async (req, res) => {
  const result = await loginAdmin(req.validatedBody);
  res.json(result);
});

export const dashboard = asyncHandler(async (req, res) => {
  const [stats, contacts, tickets, applications] = await Promise.all([
    getDashboardStats(),
    db.query("SELECT * FROM contact_submissions ORDER BY created_at DESC LIMIT 10"),
    db.query("SELECT * FROM support_tickets ORDER BY created_at DESC LIMIT 10"),
    db.query("SELECT * FROM job_applications ORDER BY created_at DESC LIMIT 10")
  ]);

  res.json({
    stats,
    latestContacts: contacts[0],
    latestTickets: tickets[0],
    latestApplications: applications[0]
  });
});

export const listTable = (tableName) =>
  asyncHandler(async (req, res) => {
    const [rows] = await db.query(`SELECT * FROM ${tableName} ORDER BY created_at DESC`);
    res.json(rows);
  });

export const listProducts = asyncHandler(async (req, res) => {
  res.json(await listActiveProducts());
});

export const listEvents = asyncHandler(async (req, res) => {
  res.json(await listEventsForAdmin());
});

export const createProductController = asyncHandler(async (req, res) => {
  res.status(201).json(await createProduct(req.validatedBody));
});

export const updateProductController = asyncHandler(async (req, res) => {
  res.json(await updateProduct(req.params.id, req.validatedBody));
});

export const deleteProductController = asyncHandler(async (req, res) => {
  res.json(await deleteProduct(req.params.id));
});

export const updateEventController = asyncHandler(async (req, res) => {
  res.json(await updateEvent(req.params.id, req.validatedBody));
});

export const deleteEventController = asyncHandler(async (req, res) => {
  res.json(await deleteEvent(req.params.id));
});

export const listJobs = asyncHandler(async (req, res) => {
  res.json(await listActiveJobs());
});

export const deleteJob = asyncHandler(async (req, res) => {
  res.json(await deleteJobPosting(req.params.id));
});

export const listApplications = asyncHandler(async (req, res) => {
  res.json(await listJobApplications());
});

export const reviewApplication = asyncHandler(async (req, res) => {
  res.json(await updateJobApplicationReview(req.params.id, req.validatedBody.reviewStatus));
});

export const deleteApplication = asyncHandler(async (req, res) => {
  res.json(await deleteJobApplication(req.params.id));
});

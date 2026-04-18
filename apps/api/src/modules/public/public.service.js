import { db } from "../../config/db.js";
import { randomUUID } from "crypto";
import { ApiError } from "../../utils/ApiError.js";

export const insertContact = async (data) => {
  const id = randomUUID();
  await db.query(
    `INSERT INTO contact_submissions (id, name, email, phone, message, source)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, data.name, data.email, data.phone || null, data.message, data.source || "website"]
  );
  return { id, ...data, source: data.source || "website" };
};

export const insertCareer = async (data) => {
  const id = randomUUID();
  await db.query(
    `INSERT INTO career_applications
    (id, full_name, email, phone, job_title, experience_years, linkedin_url, cover_letter)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      data.fullName,
      data.email,
      data.phone || null,
      data.jobTitle,
      data.experienceYears,
      data.linkedinUrl || null,
      data.coverLetter || null
    ]
  );
  return { id, ...data };
};

export const insertPurchaseInquiry = async (data) => {
  const id = randomUUID();
  await db.query(
    `INSERT INTO purchase_inquiries
    (id, full_name, email, phone, vehicle_model, budget_range, city, message)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      data.fullName,
      data.email,
      data.phone || null,
      data.vehicleModel,
      data.budgetRange || null,
      data.city || null,
      data.message || null
    ]
  );
  return { id, ...data };
};

export const insertSupportTicket = async (data) => {
  const id = randomUUID();
  await db.query(
    `INSERT INTO support_tickets
    (id, full_name, email, phone, subject, issue)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [id, data.fullName, data.email, data.phone || null, data.subject, data.issue]
  );
  return { id, ...data, status: "open" };
};

export const listEvents = async () => {
  const [rows] = await db.query("SELECT * FROM events ORDER BY event_date DESC");
  return rows;
};

export const listJobs = async () => {
  const [rows] = await db.query(
    "SELECT * FROM job_postings WHERE is_active = TRUE ORDER BY created_at DESC"
  );
  return rows;
};

export const listProducts = async () => {
  const [rows] = await db.query(
    `SELECT
      id,
      name,
      description AS blurb,
      range_text AS \`range\`,
      top_speed AS topSpeed,
      badge
     FROM products
     WHERE is_active = TRUE
     ORDER BY created_at DESC`
  );

  return rows;
};

export const getJobById = async (jobId) => {
  const [rows] = await db.query(
    `SELECT * FROM job_postings
     WHERE id = ? AND is_active = TRUE
     LIMIT 1`,
    [jobId]
  );

  return rows[0] || null;
};

export const createJobApplication = async (jobId, data, file) => {
  const job = await getJobById(jobId);

  if (!job) {
    throw new ApiError(404, "Job posting not found");
  }

  const id = randomUUID();
  await db.query(
    `INSERT INTO job_applications
    (id, job_posting_id, job_title, full_name, email, phone, experience_years, linkedin_url, resume_original_name, resume_storage_name, resume_path)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      job.id,
      job.title,
      data.fullName,
      data.email,
      data.phone,
      data.experienceYears,
      data.linkedinUrl || null,
      file.originalname,
      file.filename,
      `/uploads/resumes/${file.filename}`
    ]
  );

  return {
    id,
    jobPostingId: job.id,
    jobTitle: job.title,
    fullName: data.fullName,
    email: data.email,
    reviewStatus: "pending"
  };
};

export const createEvent = async (data) => {
  const id = randomUUID();
  await db.query(
    `INSERT INTO events (id, title, description, venue, city, event_date, banner_url, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, data.title, data.description, data.venue, data.city, data.eventDate, data.bannerUrl || null, data.status]
  );
  return { id, ...data };
};

export const createJobPosting = async (data) => {
  const id = randomUUID();
  await db.query(
    `INSERT INTO job_postings (id, title, department, location, employment_type, description, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [id, data.title, data.department, data.location, data.employmentType, data.description, data.isActive]
  );
  return { id, ...data };
};
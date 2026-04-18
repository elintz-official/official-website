import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";
import { db } from "../../config/db.js";
import { env } from "../../config/env.js";
import { ApiError } from "../../utils/ApiError.js";
import { signToken } from "../../utils/jwt.js";

export const loginAdmin = async ({ email, password }) => {
  if (email === env.adminEmail && password === env.adminPassword) {
    return { 
      token: signToken({ sub: "env-admin", email, role: "admin" }),
      admin: {
        id: "env-admin",
        email,
        fullName: "ELintz Admin"
      }
    };
  }

  const [rows] = await db.query(
    "SELECT id, email, full_name, password_hash FROM admin_users WHERE email = ? LIMIT 1",
    [email]
  );

  const admin = rows[0];

  if (!admin) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isValid = await bcrypt.compare(password, admin.password_hash);

  if (!isValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  return {
    token: signToken({ sub: admin.id, email: admin.email, role: "admin" }),
    admin: {
      id: admin.id,
      email: admin.email,
      fullName: admin.full_name
    }
  };
};

export const getDashboardStats = async () => {
  const [contacts, tickets, applications] = await Promise.all([
    db.query("SELECT COUNT(*) AS count FROM contact_submissions"),
    db.query("SELECT COUNT(*) AS count FROM support_tickets"),
    db.query("SELECT COUNT(*) AS count FROM job_applications")
  ]);

  return {
    contacts: Number(contacts[0][0].count),
    supportTickets: Number(tickets[0][0].count),
    jobApplications: Number(applications[0][0].count)
  };
};

export const listActiveJobs = async () => {
  const [rows] = await db.query(
    `SELECT id, title, department, location, employment_type, description, is_active, created_at
     FROM job_postings
     WHERE is_active = TRUE
     ORDER BY created_at DESC`
  );

  return rows;
};

export const listEventsForAdmin = async () => {
  const [rows] = await db.query(
    `SELECT
      id,
      title,
      description,
      venue,
      city,
      event_date,
      banner_url,
      status,
      created_at,
      updated_at
     FROM events
     ORDER BY event_date DESC, created_at DESC`
  );

  return rows;
};

export const listActiveProducts = async () => {
  const [rows] = await db.query(
    `SELECT
      id,
      name,
      description,
      range_text,
      top_speed,
      badge,
      is_active,
      created_at
     FROM products
     WHERE is_active = TRUE
     ORDER BY created_at DESC`
  );

  return rows;
};

export const createProduct = async (data) => {
  const id = randomUUID();

  try {
    await db.query(
      `INSERT INTO products (id, name, description, range_text, top_speed, badge, is_active)
       VALUES (?, ?, ?, ?, ?, ?, TRUE)`,
      [id, data.name, data.description, data.range, data.topSpeed, data.badge || "New"]
    );
  } catch (error) {
    if (error?.code === "ER_DUP_ENTRY") {
      throw new ApiError(409, "A product with this name already exists");
    }
    throw error;
  }

  return { id, ...data, badge: data.badge || "New" };
};

export const updateProduct = async (productId, data) => {
  try {
    const [result] = await db.query(
      `UPDATE products
       SET name = ?, description = ?, range_text = ?, top_speed = ?, badge = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ? AND is_active = TRUE`,
      [data.name, data.description, data.range, data.topSpeed, data.badge || "New", productId]
    );

    if (!result.affectedRows) {
      throw new ApiError(404, "Product not found");
    }
  } catch (error) {
    if (error?.code === "ER_DUP_ENTRY") {
      throw new ApiError(409, "A product with this name already exists");
    }
    throw error;
  }

  return { message: "Product updated successfully", id: productId };
};

export const deleteProduct = async (productId) => {
  const [result] = await db.query(
    `UPDATE products
     SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND is_active = TRUE`,
    [productId]
  );

  if (!result.affectedRows) {
    throw new ApiError(404, "Product not found");
  }

  return { message: "Product removed successfully" };
};

export const updateEvent = async (eventId, data) => {
  const [result] = await db.query(
    `UPDATE events
     SET title = ?,
         description = ?,
         venue = ?,
         city = ?,
         event_date = ?,
         banner_url = ?,
         status = ?,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [
      data.title,
      data.description,
      data.venue,
      data.city,
      data.eventDate,
      data.bannerUrl || null,
      data.status,
      eventId
    ]
  );

  if (!result.affectedRows) {
    throw new ApiError(404, "Event not found");
  }

  return { message: "Event updated successfully", id: eventId };
};

export const deleteEvent = async (eventId) => {
  const [result] = await db.query(
    `DELETE FROM events
     WHERE id = ?`,
    [eventId]
  );

  if (!result.affectedRows) {
    throw new ApiError(404, "Event not found");
  }

  return { message: "Event deleted successfully" };
};

export const deleteJobPosting = async (jobId) => {
  const [result] = await db.query(
    `UPDATE job_postings
     SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND is_active = TRUE`,
    [jobId]
  );

  if (!result.affectedRows) {
    throw new ApiError(404, "Job posting not found");
  }

  return { message: "Job posting deleted successfully" };
};

export const listJobApplications = async () => {
  const [rows] = await db.query(
    `SELECT
      ja.id,
      ja.job_posting_id,
      ja.job_title,
      ja.full_name,
      ja.email,
      ja.phone,
      ja.experience_years,
      ja.linkedin_url,
      ja.resume_original_name,
      ja.resume_path,
      ja.review_status,
      ja.created_at,
      jp.department,
      jp.location,
      jp.employment_type
     FROM job_applications ja
     LEFT JOIN job_postings jp ON jp.id = ja.job_posting_id
     ORDER BY ja.created_at DESC`
  );

  return rows;
};

export const updateJobApplicationReview = async (applicationId, reviewStatus) => {
  const [result] = await db.query(
    `UPDATE job_applications
     SET review_status = ?
     WHERE id = ?`,
    [reviewStatus, applicationId]
  );

  if (!result.affectedRows) {
    throw new ApiError(404, "Job application not found");
  }

  return {
    message: "Application review updated successfully",
    id: applicationId,
    reviewStatus
  };
};

export const deleteJobApplication = async (applicationId) => {
  const [rows] = await db.query(
    `SELECT review_status
     FROM job_applications
     WHERE id = ?
     LIMIT 1`,
    [applicationId]
  );

  const application = rows[0];

  if (!application) {
    throw new ApiError(404, "Job application not found");
  }

  if (application.review_status === "pending") {
    throw new ApiError(400, "Review the application before deleting it");
  }

  const [result] = await db.query(
    `DELETE FROM job_applications
     WHERE id = ?`,
    [applicationId]
  );

  if (!result.affectedRows) {
    throw new ApiError(404, "Job application not found");
  }

  return { message: "Application deleted successfully" };
};

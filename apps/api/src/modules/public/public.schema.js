import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10),
  source: z.string().optional()
});

export const careerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  jobTitle: z.string().min(2),
  experienceYears: z.coerce.number().min(0).max(50).default(0),
  linkedinUrl: z.string().url().optional().or(z.literal("")),
  coverLetter: z.string().optional()
});

export const jobApplicationSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  experienceYears: z.coerce.number().min(0).max(50).default(0),
  linkedinUrl: z.string().url().optional().or(z.literal(""))
});

export const purchaseInquirySchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  vehicleModel: z.string().min(2),
  budgetRange: z.string().optional(),
  city: z.string().optional(),
  message: z.string().optional()
});

export const supportSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(3),
  issue: z.string().min(10)
});

export const eventSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  venue: z.string().min(3),
  city: z.string().min(2),
  eventDate: z.string(),
  bannerUrl: z.string().url().optional().or(z.literal("")),
  status: z.enum(["upcoming", "past"])
});

export const jobPostingSchema = z.object({
  title: z.string().min(3),
  department: z.string().min(2),
  location: z.string().min(2),
  employmentType: z.string().min(2),
  description: z.string().min(10),
  isActive: z.boolean().default(true)
});

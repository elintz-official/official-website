import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const applicationReviewSchema = z.object({
  reviewStatus: z.enum(["pending", "reviewed", "shortlisted", "rejected"])
});

export const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  range: z.string().min(2),
  topSpeed: z.string().min(2),
  badge: z.string().min(2).max(60).optional().or(z.literal(""))
});

export const productUpdateSchema = productSchema;

export const eventUpdateSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  venue: z.string().min(3),
  city: z.string().min(2),
  eventDate: z.string(),
  bannerUrl: z.string().url().optional().or(z.literal("")),
  status: z.enum(["upcoming", "past"])
});

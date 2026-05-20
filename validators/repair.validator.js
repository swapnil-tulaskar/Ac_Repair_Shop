import { z } from "zod";

export const createRepairSchema = z.object({
  title: z.string().min(1, "Title required").max(100, "Title too long"),
  description: z.string().min(1, "Description required")
});

export const updateRepairSchema = z.object({
  description: z.string().min(1, "Description required")
});

export const updateStatusSchema = z.object({
  status: z.enum(["pending", "assigned", "in-progress", "completed"], "Invalid status")
});
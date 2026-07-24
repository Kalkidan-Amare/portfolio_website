import { z } from "zod";

/** Single source of truth — imported by both the form and the API route. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "That name is a little too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(160),
  subject: z
    .string()
    .trim()
    .min(2, "Add a short subject")
    .max(120, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(10, "A little more detail helps — at least 10 characters")
    .max(4000, "Message is too long (4000 char max)"),
  // Anti-spam: honeypot must stay empty; timestamp guards against instant bots.
  company: z.string().max(0).optional(),
  startedAt: z.number().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

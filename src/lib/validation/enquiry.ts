import { z } from "zod";
import { SERVICES } from "@/config/site-content";

export const ALLOWED_SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  "Custom / Multiple Solutions",
] as const;

export const ALLOWED_BUDGET_TIERS = [
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000 – ₹15,00,000",
  "₹15,00,000+",
  "To Be Discussed",
] as const;

/**
 * Strips ASCII control characters and normalizes whitespace safely.
 */
export function sanitizePlainText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

export const enquiryPayloadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer.")
    .transform(sanitizePlainText),
  businessEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid business email address.")
    .max(180, "Email address must be 180 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(32, "Phone number must be 32 characters or fewer.")
    .regex(
      /^[+\d\s().-]{7,32}$/,
      "Phone number may only contain digits, spaces, +, -, and parentheses."
    ),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(140, "Company name must be 140 characters or fewer.")
    .transform(sanitizePlainText),
  requiredService: z
    .string()
    .trim()
    .refine(
      (val) => (ALLOWED_SERVICE_OPTIONS as readonly string[]).includes(val),
      "Please select a valid service."
    ),
  estimatedBudget: z
    .string()
    .trim()
    .refine(
      (val) => (ALLOWED_BUDGET_TIERS as readonly string[]).includes(val),
      "Please select an estimated budget range."
    ),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters describing your goals or scope.")
    .max(3000, "Project description must be 3,000 characters or fewer.")
    .transform(sanitizePlainText),
  sourcePage: z
    .string()
    .trim()
    .max(120)
    .optional()
    .default("/")
    .transform((val) => sanitizePlainText(val) || "/"),
  // Anti-spam fields
  website: z.string().max(200).optional().default(""),
  formLoadedAt: z.number().finite().nonnegative().optional(),
});

export type EnquiryInput = z.infer<typeof enquiryPayloadSchema>;

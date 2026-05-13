import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(72),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const businessSchema = z.object({
  companyName: z.string().min(2).max(120),
  gstNumber: z
    .string()
    .regex(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
      "Invalid GST number"
    ),
  panNumber: z
    .string()
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN number"),
  businessType: z.enum([
    "PROPRIETORSHIP",
    "PARTNERSHIP",
    "LLP",
    "PRIVATE_LIMITED",
    "PUBLIC_LIMITED",
  ]),
  annualTurnover: z.coerce.number().min(0),
  addressLine: z.string().min(3).max(200),
  city: z.string().min(2).max(80),
  state: z.string().min(2).max(80),
  pincode: z.string().regex(/^[0-9]{6}$/, "Invalid pincode"),
  contactPhone: z.string().regex(/^[0-9]{10}$/, "Invalid phone"),
});

export const loanSchema = z.object({
  amount: z.coerce.number().min(50000).max(50000000),
  tenureMonths: z.coerce.number().int().min(3).max(120),
  purpose: z.enum([
    "WORKING_CAPITAL",
    "EQUIPMENT",
    "EXPANSION",
    "INVENTORY",
    "OTHER",
  ]),
  notes: z.string().max(1000).optional().or(z.literal("")),
});

export const statusUpdateSchema = z.object({
  status: z.enum([
    "PENDING",
    "UNDER_REVIEW",
    "NEEDS_DOCUMENTS",
    "APPROVED",
    "REJECTED",
  ]),
  adminNote: z.string().max(1000).optional().or(z.literal("")),
});

export const documentTypeEnum = z.enum([
  "GST_CERTIFICATE",
  "PAN_CARD",
  "BANK_STATEMENT",
  "ITR",
  "OTHER",
]);

import { z } from "zod";

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;
const INTL_PHONE_REGEX = /^\+[1-9]\d{7,14}$/;
const INDIAN_PINCODE_REGEX = /^[1-9]\d{5}$/;

export function normalizePhone(raw: string): string {
  const cleaned = raw.replace(/[\s()-]/g, "").trim();
  if (cleaned.startsWith("+91") && cleaned.length === 13) {
    return cleaned.slice(3);
  }
  if (cleaned.startsWith("91") && cleaned.length === 12) {
    return cleaned.slice(2);
  }
  if (cleaned.startsWith("0") && cleaned.length === 11) {
    return cleaned.slice(1);
  }
  return cleaned;
}

export const phoneSchema = z
  .string()
  .trim()
  .transform(normalizePhone)
  .refine(
    (val) => INDIAN_PHONE_REGEX.test(val) || INTL_PHONE_REGEX.test(val),
    "Enter a valid 10-digit Indian mobile number or international number with country code."
  );

export const indianPincodeSchema = z
  .string()
  .trim()
  .regex(INDIAN_PINCODE_REGEX, "Enter a valid 6-digit Indian pincode.");

export const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(254),
  phone: phoneSchema,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(72, "Password is too long."),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(254),
  password: z.string().min(1, "Password is required.").max(72),
});

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(80),
  phone: phoneSchema,
});

export const addressSchema = z.object({
  fullName: z.string().trim().min(2, "Recipient name is required.").max(80),
  phone: phoneSchema,
  line1: z.string().trim().min(5, "Street address is required.").max(150),
  line2: z.string().trim().max(150).optional().default(""),
  city: z.string().trim().min(2, "City is required.").max(60),
  state: z.string().trim().min(2, "State is required.").max(60),
  pincode: indianPincodeSchema,
  country: z.string().trim().min(2).max(60).default("India"),
  isDefault: z.boolean().optional().default(false),
});

export const wishlistToggleSchema = z.object({
  productId: z.string().trim().min(1).max(120),
});

export const cartItemMutationSchema = z.object({
  productId: z.string().trim().min(1).max(120),
  selectedSize: z.enum(["XS", "S", "M", "L", "XL"]).default("M"),
  quantity: z.number().int().min(1).max(99).default(1),
});

export const createOrderSchema = z.object({
  items: z.array(cartItemMutationSchema).min(1, "Your cart is empty.").max(50),
  shippingAddress: addressSchema,
  saveAddress: z.boolean().optional().default(false),
});

export const submitUtrSchema = z.object({
  upiRef: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9]{10,30}$/, "Enter a valid 12-digit UPI UTR / transaction reference."),
});

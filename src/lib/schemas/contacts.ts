import { z } from "zod";

export const contactIdSchema = z.number().int().positive();

export const addressSchema = z.object({
  zip: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value.length === 8, "Enter a valid ZIP code"),
  state: z.string().length(2, "Select a state"),
  city: z.string().min(1, "Select a city"),
  street: z.string().min(1, "Enter the street"),
  district: z.string().min(1, "Enter the neighborhood"),
  number: z
    .string()
    .min(1, "Enter the number")
    .regex(/^\d+$/, "Enter a valid number"),
  complement: z.string().optional(),
});

export const phoneSchema = z.object({
  number: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value.length >= 8, "Enter at least 8 digits"),
  model: z.enum(["cell", "home"]),
});

export const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  addresses: z.array(addressSchema).min(1, "Add at least one address"),
  phones: z.array(phoneSchema).min(1, "Add at least one phone"),
});

export const createContactSchema = contactSchema;
export type CreateContactInput = z.infer<typeof createContactSchema>;

export const updateContactSchema = contactSchema;
export type UpdateContactInput = z.infer<typeof updateContactSchema>;

export type AddressInput = z.infer<typeof addressSchema>;
export type PhoneInput = z.infer<typeof phoneSchema>;

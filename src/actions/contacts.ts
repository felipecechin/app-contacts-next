"use server";

import { revalidatePath } from "next/cache";
import {
  createContact,
  deleteContact,
  updateContact,
} from "@/db/queries/contacts";
import {
  contactIdSchema,
  createContactSchema,
  type CreateContactInput,
  updateContactSchema,
  type UpdateContactInput,
} from "@/lib/schemas/contacts";

export async function createContactAction(data: CreateContactInput) {
  const parsed = createContactSchema.safeParse(data);
  if (!parsed.success) throw new Error("Invalid contact data");

  const contact = await createContact(
    parsed.data.name,
    parsed.data.addresses,
    parsed.data.phones
  );

  revalidatePath("/");
  return contact;
}

export async function updateContactAction(
  contactId: number,
  data: UpdateContactInput
) {
  const parsedId = contactIdSchema.safeParse(contactId);
  if (!parsedId.success) throw new Error("Invalid contact");

  const parsed = updateContactSchema.safeParse(data);
  if (!parsed.success) throw new Error("Invalid contact data");

  const contact = await updateContact(
    parsedId.data,
    parsed.data.name,
    parsed.data.addresses,
    parsed.data.phones
  );

  revalidatePath("/");
  return contact;
}

export async function deleteContactAction(contactId: number) {
  const parsedId = contactIdSchema.safeParse(contactId);
  if (!parsedId.success) throw new Error("Invalid contact");

  await deleteContact(parsedId.data);

  revalidatePath("/");
}

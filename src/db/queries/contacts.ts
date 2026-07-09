import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { addressesTable, contactsTable, phonesTable } from "@/db/schema";
import type { AddressInput, PhoneInput } from "@/lib/schemas/contacts";

export function getContacts() {
  return db.query.contactsTable.findMany({
    with: { addresses: true, phones: true },
    orderBy: [asc(contactsTable.name)],
  });
}

export function getContactById(contactId: number) {
  return db.query.contactsTable.findFirst({
    where: eq(contactsTable.id, contactId),
    with: { addresses: true, phones: true },
  });
}

export async function createContact(
  name: string,
  addresses: AddressInput[],
  phones: PhoneInput[]
) {
  const [contact] = await db
    .insert(contactsTable)
    .values({ name })
    .returning();

  await db
    .insert(addressesTable)
    .values(
      addresses.map((address) => ({
        ...address,
        number: Number(address.number),
        contactId: contact.id,
      }))
    );

  await db
    .insert(phonesTable)
    .values(phones.map((phone) => ({ ...phone, contactId: contact.id })));

  return getContactById(contact.id);
}

export async function updateContact(
  contactId: number,
  name: string,
  addresses: AddressInput[],
  phones: PhoneInput[]
) {
  await db
    .update(contactsTable)
    .set({ name, updatedAt: new Date() })
    .where(eq(contactsTable.id, contactId));

  await db.delete(addressesTable).where(eq(addressesTable.contactId, contactId));
  await db.delete(phonesTable).where(eq(phonesTable.contactId, contactId));

  await db
    .insert(addressesTable)
    .values(
      addresses.map((address) => ({
        ...address,
        number: Number(address.number),
        contactId,
      }))
    );

  await db
    .insert(phonesTable)
    .values(phones.map((phone) => ({ ...phone, contactId })));

  return getContactById(contactId);
}

export async function deleteContact(contactId: number) {
  await db.delete(contactsTable).where(eq(contactsTable.id, contactId));
}

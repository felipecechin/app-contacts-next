import type { addressesTable, contactsTable, phonesTable } from "@/db/schema";

export type Address = typeof addressesTable.$inferSelect;
export type Phone = typeof phonesTable.$inferSelect;
export type Contact = typeof contactsTable.$inferSelect & {
  addresses: Address[];
  phones: Phone[];
};

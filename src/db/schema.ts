import { relations } from "drizzle-orm";
import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const contactsTable = pgTable("contacts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const addressesTable = pgTable("addresses", {
  id: serial("id").primaryKey(),
  contactId: integer("contact_id")
    .notNull()
    .references(() => contactsTable.id, { onDelete: "cascade" }),
  zip: varchar("zip", { length: 8 }).notNull(),
  state: varchar("state", { length: 2 }).notNull(),
  city: text("city").notNull(),
  street: text("street").notNull(),
  district: text("district").notNull(),
  number: integer("number").notNull(),
  complement: text("complement"),
});

export const phonesTable = pgTable("phones", {
  id: serial("id").primaryKey(),
  contactId: integer("contact_id")
    .notNull()
    .references(() => contactsTable.id, { onDelete: "cascade" }),
  number: varchar("number", { length: 20 }).notNull(),
  model: varchar("model", { length: 10, enum: ["cell", "home"] })
    .notNull()
    .default("cell"),
});

export const contactsRelations = relations(contactsTable, ({ many }) => ({
  addresses: many(addressesTable),
  phones: many(phonesTable),
}));

export const addressesRelations = relations(addressesTable, ({ one }) => ({
  contact: one(contactsTable, {
    fields: [addressesTable.contactId],
    references: [contactsTable.id],
  }),
}));

export const phonesRelations = relations(phonesTable, ({ one }) => ({
  contact: one(contactsTable, {
    fields: [phonesTable.contactId],
    references: [contactsTable.id],
  }),
}));

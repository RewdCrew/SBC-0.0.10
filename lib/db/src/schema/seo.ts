import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const seoMetadataTable = pgTable("seo_metadata", {
  id: serial("id").primaryKey(),
  page: text("page").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  ogTitle: text("og_title"),
  ogDescription: text("og_description"),
  ogImage: text("og_image"),
  keywords: text("keywords"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertSeoMetadataSchema = createInsertSchema(seoMetadataTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertSeoMetadata = z.infer<typeof insertSeoMetadataSchema>;
export type SeoMetadata = typeof seoMetadataTable.$inferSelect;

import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const presskitAssetsTable = pgTable("presskit_assets", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  assetType: text("asset_type").notNull(),
  url: text("url").notNull(),
  cloudinaryPublicId: text("cloudinary_public_id"),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertPresskitAssetSchema = createInsertSchema(presskitAssetsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertPresskitAsset = z.infer<typeof insertPresskitAssetSchema>;
export type PresskitAsset = typeof presskitAssetsTable.$inferSelect;

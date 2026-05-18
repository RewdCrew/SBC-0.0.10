import { pgTable, text, serial, timestamp, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const beatboxersTable = pgTable("beatboxers", {
  id: serial("id").primaryKey(),
  displayName: text("display_name").notNull(),
  bio: text("bio"),
  city: text("city").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  tags: text("tags").notNull().default(""),
  imageUrl: text("image_url"),
  instagramUrl: text("instagram_url"),
  youtubeUrl: text("youtube_url"),
  tiktokUrl: text("tiktok_url"),
  bookingAvailable: boolean("booking_available").notNull().default(false),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertBeatboxerSchema = createInsertSchema(beatboxersTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertBeatboxer = z.infer<typeof insertBeatboxerSchema>;
export type Beatboxer = typeof beatboxersTable.$inferSelect;

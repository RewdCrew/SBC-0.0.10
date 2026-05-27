import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, bookingsTable } from "@workspace/db";
import { sendBookingPushNotification } from "../push";
import { sendBookingEmail } from "../../lib/email";
import { logger } from "../../lib/logger";
import {
  ListBookingsQueryParams,
  ListBookingsResponse,
  CreateBookingBody,
  GetBookingParams,
  GetBookingResponse,
  UpdateBookingParams,
  UpdateBookingBody,
  UpdateBookingResponse,
  DeleteBookingParams,
  GetBookingStatsResponse,
} from "@workspace/api-zod";
import { getAuth } from "@clerk/express";

const router: IRouter = Router();

function requireAuth(req: any, res: any, next: any) {
  const auth = getAuth(req);
  if (!auth?.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

router.get("/bookings", requireAuth, async (req, res): Promise<void> => {
  const query = ListBookingsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }
  let rows = await db.select().from(bookingsTable).orderBy(bookingsTable.createdAt);
  if (query.data.status) {
    rows = rows.filter((r) => r.status === query.data.status);
  }
  if (query.data.eventType) {
    rows = rows.filter((r) => r.eventType === query.data.eventType);
  }
  res.json(ListBookingsResponse.parse(rows.map(toBookingResponse)));
});

router.post("/bookings", async (req, res): Promise<void> => {
  const parsed = CreateBookingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [booking] = await db.insert(bookingsTable).values(parsed.data).returning();
  sendBookingPushNotification({ name: booking.name, eventType: booking.eventType, eventDate: booking.eventDate }).catch((err: unknown) => {
    logger.error({ err }, "sendBookingPushNotification threw unexpectedly");
  });
  sendBookingEmail({
    name: booking.name,
    email: booking.email,
    phone: booking.phone,
    eventType: booking.eventType,
    eventDate: booking.eventDate,
    message: booking.message,
  }).catch((err: unknown) => {
    logger.error({ err }, "sendBookingEmail threw unexpectedly");
  });
  res.status(201).json(GetBookingResponse.parse(toBookingResponse(booking)));
});

router.get("/bookings/stats", requireAuth, async (_req, res): Promise<void> => {
  const rows = await db.select().from(bookingsTable);
  const byType: Record<string, number> = {};
  for (const r of rows) {
    byType[r.eventType] = (byType[r.eventType] ?? 0) + 1;
  }
  const stats = GetBookingStatsResponse.parse({
    total: rows.length,
    pending: rows.filter((r) => r.status === "pending").length,
    confirmed: rows.filter((r) => r.status === "confirmed").length,
    rejected: rows.filter((r) => r.status === "rejected").length,
    byEventType: Object.entries(byType).map(([eventType, count]) => ({ eventType, count })),
  });
  res.json(stats);
});

router.get("/bookings/:id", requireAuth, async (req, res): Promise<void> => {
  const params = GetBookingParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, params.data.id));
  if (!booking) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }
  res.json(GetBookingResponse.parse(toBookingResponse(booking)));
});

router.patch("/bookings/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateBookingParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateBookingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [booking] = await db
    .update(bookingsTable)
    .set(parsed.data)
    .where(eq(bookingsTable.id, params.data.id))
    .returning();
  if (!booking) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }
  res.json(UpdateBookingResponse.parse(toBookingResponse(booking)));
});

router.delete("/bookings/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteBookingParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db.delete(bookingsTable).where(eq(bookingsTable.id, params.data.id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }
  res.sendStatus(204);
});

function toBookingResponse(b: typeof bookingsTable.$inferSelect) {
  return {
    ...b,
    createdAt: b.createdAt.toISOString(),
    updatedAt: b.updatedAt.toISOString(),
  };
}

export default router;

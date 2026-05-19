import { Router, type IRouter } from "express";
import webpush from "web-push";
import { db, pushSubscriptionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { getAuth } from "@clerk/express";

const VAPID_PUBLIC = process.env.VAPID_PUBLIC_KEY ?? "";
const VAPID_PRIVATE = process.env.VAPID_PRIVATE_KEY ?? "";

if (VAPID_PUBLIC && VAPID_PRIVATE) {
  webpush.setVapidDetails("mailto:info@sbcommunity.se", VAPID_PUBLIC, VAPID_PRIVATE);
}

type SubscribeBodyType = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

function isSubscribeBody(body: unknown): body is SubscribeBodyType {
  const b = body as any;
  return (
    typeof b?.endpoint === "string" &&
    typeof b?.keys?.p256dh === "string" &&
    typeof b?.keys?.auth === "string"
  );
}

const router: IRouter = Router();

function requireAuth(req: any, res: any, next: any) {
  const auth = getAuth(req);
  if (!auth?.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

router.post("/push/subscribe", requireAuth, async (req, res): Promise<void> => {
  if (!isSubscribeBody(req.body)) {
    res.status(400).json({ error: "Invalid body: endpoint and keys.p256dh/auth required" });
    return;
  }
  const { endpoint, keys } = req.body;
  const auth = getAuth(req);
  await db
    .insert(pushSubscriptionsTable)
    .values({ endpoint, p256dh: keys.p256dh, auth: keys.auth, userId: auth.userId ?? null })
    .onConflictDoUpdate({
      target: pushSubscriptionsTable.endpoint,
      set: { p256dh: keys.p256dh, auth: keys.auth },
    });
  res.status(201).json({ ok: true });
});

router.delete("/push/subscribe", requireAuth, async (req, res): Promise<void> => {
  const { endpoint } = req.body as { endpoint?: string };
  if (!endpoint) {
    res.status(400).json({ error: "endpoint required" });
    return;
  }
  await db.delete(pushSubscriptionsTable).where(eq(pushSubscriptionsTable.endpoint, endpoint));
  res.sendStatus(204);
});

export async function sendBookingPushNotification(booking: {
  name: string;
  eventType: string;
  eventDate: string;
}) {
  if (!VAPID_PUBLIC || !VAPID_PRIVATE) return;
  const subs = await db.select().from(pushSubscriptionsTable);
  if (subs.length === 0) return;

  const payload = JSON.stringify({
    title: "Ny bokningsförfrågan! 📩",
    body: `${booking.name} — ${booking.eventType} den ${booking.eventDate}`,
    url: "/admin",
    tag: "new-booking",
  });

  await Promise.allSettled(
    subs.map((sub) =>
      webpush
        .sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, payload)
        .catch(async (err: { statusCode?: number }) => {
          if (err.statusCode === 410 || err.statusCode === 404) {
            await db.delete(pushSubscriptionsTable).where(eq(pushSubscriptionsTable.endpoint, sub.endpoint));
          }
        })
    )
  );
}

export default router;

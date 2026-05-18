import { Router, type IRouter } from "express";
import { db, analyticsEventsTable } from "@workspace/db";
import { gte, sql } from "drizzle-orm";
import {
  TrackEventBody,
  GetAnalyticsStatsQueryParams,
  GetAnalyticsStatsResponse,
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

router.post("/analytics/event", async (req, res): Promise<void> => {
  const parsed = TrackEventBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [event] = await db.insert(analyticsEventsTable).values(parsed.data).returning();
  res.status(201).json({
    id: event.id,
    eventType: event.eventType,
    page: event.page,
    metadata: event.metadata ?? null,
    createdAt: event.createdAt.toISOString(),
  });
});

router.get("/analytics/stats", requireAuth, async (req, res): Promise<void> => {
  const query = GetAnalyticsStatsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }
  const days = query.data.days ?? 30;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const rows = await db
    .select()
    .from(analyticsEventsTable)
    .where(gte(analyticsEventsTable.createdAt, since))
    .orderBy(analyticsEventsTable.createdAt);

  const pageViews = rows.filter((r) => r.eventType === "page_view");
  const pageCountMap: Record<string, number> = {};
  for (const r of pageViews) {
    pageCountMap[r.page] = (pageCountMap[r.page] ?? 0) + 1;
  }

  const topPages = Object.entries(pageCountMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([page, views]) => ({ page, views }));

  const dayMap: Record<string, number> = {};
  for (const r of pageViews) {
    const day = r.createdAt.toISOString().slice(0, 10);
    dayMap[day] = (dayMap[day] ?? 0) + 1;
  }
  const recentActivity = Object.entries(dayMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, views]) => ({ date, views }));

  const stats = GetAnalyticsStatsResponse.parse({
    totalPageViews: pageViews.length,
    uniquePages: Object.keys(pageCountMap).length,
    topPages,
    recentActivity,
  });
  res.json(stats);
});

export default router;

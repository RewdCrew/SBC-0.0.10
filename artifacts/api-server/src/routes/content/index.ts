import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, siteContentTable } from "@workspace/db";
import {
  ListContentResponse,
  GetContentParams,
  GetContentResponse,
  UpsertContentParams,
  UpsertContentBody,
  UpsertContentResponse,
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

router.get("/content", async (_req, res): Promise<void> => {
  const rows = await db.select().from(siteContentTable).orderBy(siteContentTable.section);
  res.json(ListContentResponse.parse(rows.map(toContentResponse)));
});

router.get("/content/:section", async (req, res): Promise<void> => {
  const params = GetContentParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db
    .select()
    .from(siteContentTable)
    .where(eq(siteContentTable.section, params.data.section));
  if (!row) {
    res.status(404).json({ error: "Content not found" });
    return;
  }
  res.json(GetContentResponse.parse(toContentResponse(row)));
});

router.put("/content/:section", requireAuth, async (req, res): Promise<void> => {
  const params = UpsertContentParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpsertContentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .insert(siteContentTable)
    .values({ section: params.data.section, ...parsed.data })
    .onConflictDoUpdate({
      target: siteContentTable.section,
      set: { ...parsed.data, updatedAt: new Date() },
    })
    .returning();
  res.json(UpsertContentResponse.parse(toContentResponse(row)));
});

function toContentResponse(c: typeof siteContentTable.$inferSelect) {
  return {
    ...c,
    updatedAt: c.updatedAt.toISOString(),
  };
}

export default router;

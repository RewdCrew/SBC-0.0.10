import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, seoMetadataTable } from "@workspace/db";
import {
  ListSeoMetadataResponse,
  GetSeoMetadataParams,
  GetSeoMetadataResponse,
  UpsertSeoMetadataParams,
  UpsertSeoMetadataBody,
  UpsertSeoMetadataResponse,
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

router.get("/seo", async (_req, res): Promise<void> => {
  const rows = await db.select().from(seoMetadataTable).orderBy(seoMetadataTable.page);
  res.json(ListSeoMetadataResponse.parse(rows.map(toSeoResponse)));
});

router.get("/seo/:page", async (req, res): Promise<void> => {
  const params = GetSeoMetadataParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db
    .select()
    .from(seoMetadataTable)
    .where(eq(seoMetadataTable.page, params.data.page));
  if (!row) {
    res.status(404).json({ error: "SEO metadata not found" });
    return;
  }
  res.json(GetSeoMetadataResponse.parse(toSeoResponse(row)));
});

router.put("/seo/:page", requireAuth, async (req, res): Promise<void> => {
  const params = UpsertSeoMetadataParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpsertSeoMetadataBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .insert(seoMetadataTable)
    .values({ page: params.data.page, ...parsed.data })
    .onConflictDoUpdate({
      target: seoMetadataTable.page,
      set: { ...parsed.data, updatedAt: new Date() },
    })
    .returning();
  res.json(UpsertSeoMetadataResponse.parse(toSeoResponse(row)));
});

function toSeoResponse(s: typeof seoMetadataTable.$inferSelect) {
  return {
    ...s,
    updatedAt: s.updatedAt.toISOString(),
  };
}

export default router;

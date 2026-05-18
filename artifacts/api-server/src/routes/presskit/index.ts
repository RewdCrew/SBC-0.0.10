import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, presskitAssetsTable } from "@workspace/db";
import {
  ListPresskitAssetsResponse,
  CreatePresskitAssetBody,
  UpdatePresskitAssetParams,
  UpdatePresskitAssetBody,
  UpdatePresskitAssetResponse,
  DeletePresskitAssetParams,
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

router.get("/presskit", async (_req, res): Promise<void> => {
  const rows = await db.select().from(presskitAssetsTable).orderBy(presskitAssetsTable.sortOrder);
  res.json(ListPresskitAssetsResponse.parse(rows.map(toAssetResponse)));
});

router.post("/presskit", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreatePresskitAssetBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [asset] = await db.insert(presskitAssetsTable).values(parsed.data).returning();
  res.status(201).json(toAssetResponse(asset));
});

router.patch("/presskit/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdatePresskitAssetParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdatePresskitAssetBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [asset] = await db
    .update(presskitAssetsTable)
    .set(parsed.data)
    .where(eq(presskitAssetsTable.id, params.data.id))
    .returning();
  if (!asset) {
    res.status(404).json({ error: "Asset not found" });
    return;
  }
  res.json(UpdatePresskitAssetResponse.parse(toAssetResponse(asset)));
});

router.delete("/presskit/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeletePresskitAssetParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db
    .delete(presskitAssetsTable)
    .where(eq(presskitAssetsTable.id, params.data.id))
    .returning();
  if (!deleted) {
    res.status(404).json({ error: "Asset not found" });
    return;
  }
  res.sendStatus(204);
});

function toAssetResponse(a: typeof presskitAssetsTable.$inferSelect) {
  return {
    ...a,
    createdAt: a.createdAt.toISOString(),
    updatedAt: a.updatedAt.toISOString(),
  };
}

export default router;

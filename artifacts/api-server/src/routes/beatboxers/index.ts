import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, beatboxersTable } from "@workspace/db";
import {
  ListBeatboxersQueryParams,
  ListBeatboxersResponse,
  CreateBeatboxerBody,
  GetBeatboxerParams,
  GetBeatboxerResponse,
  UpdateBeatboxerParams,
  UpdateBeatboxerBody,
  UpdateBeatboxerResponse,
  DeleteBeatboxerParams,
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

router.get("/beatboxers", async (req, res): Promise<void> => {
  const query = ListBeatboxersQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }
  let rows = await db
    .select()
    .from(beatboxersTable)
    .orderBy(beatboxersTable.displayName);
  if (query.data.city) {
    rows = rows.filter((r) =>
      r.city.toLowerCase().includes(query.data.city!.toLowerCase())
    );
  }
  if (query.data.tag) {
    rows = rows.filter((r) =>
      r.tags.toLowerCase().includes(query.data.tag!.toLowerCase())
    );
  }
  res.json(ListBeatboxersResponse.parse(rows.map(toBeatboxerResponse)));
});

router.post("/beatboxers", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateBeatboxerBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [beatboxer] = await db.insert(beatboxersTable).values({
    ...parsed.data,
    tags: parsed.data.tags ?? "",
  }).returning();
  res.status(201).json(toBeatboxerResponse(beatboxer));
});

router.get("/beatboxers/:id", async (req, res): Promise<void> => {
  const params = GetBeatboxerParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [beatboxer] = await db
    .select()
    .from(beatboxersTable)
    .where(eq(beatboxersTable.id, params.data.id));
  if (!beatboxer) {
    res.status(404).json({ error: "Beatboxer not found" });
    return;
  }
  res.json(GetBeatboxerResponse.parse(toBeatboxerResponse(beatboxer)));
});

router.patch("/beatboxers/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateBeatboxerParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateBeatboxerBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [beatboxer] = await db
    .update(beatboxersTable)
    .set(parsed.data)
    .where(eq(beatboxersTable.id, params.data.id))
    .returning();
  if (!beatboxer) {
    res.status(404).json({ error: "Beatboxer not found" });
    return;
  }
  res.json(UpdateBeatboxerResponse.parse(toBeatboxerResponse(beatboxer)));
});

router.delete("/beatboxers/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteBeatboxerParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db
    .delete(beatboxersTable)
    .where(eq(beatboxersTable.id, params.data.id))
    .returning();
  if (!deleted) {
    res.status(404).json({ error: "Beatboxer not found" });
    return;
  }
  res.sendStatus(204);
});

function toBeatboxerResponse(b: typeof beatboxersTable.$inferSelect) {
  return {
    ...b,
    createdAt: b.createdAt.toISOString(),
    updatedAt: b.updatedAt.toISOString(),
  };
}

export default router;

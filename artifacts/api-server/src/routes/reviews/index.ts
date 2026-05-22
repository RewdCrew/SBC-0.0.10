import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, reviewsTable } from "@workspace/db";
import {
  ListReviewsResponse,
  ListPendingReviewsResponse,
  CreateReviewBody,
  ApproveReviewParams,
  ApproveReviewResponse,
  DeleteReviewParams,
  UpdateReviewParams,
  UpdateReviewBody,
  UpdateReviewResponse,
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

function toReviewResponse(r: typeof reviewsTable.$inferSelect) {
  return {
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}

// Public: list approved reviews
router.get("/reviews", async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(reviewsTable)
    .where(eq(reviewsTable.approved, true))
    .orderBy(reviewsTable.createdAt);
  res.json(ListReviewsResponse.parse(rows.map(toReviewResponse)));
});

// Public: submit a review (starts unapproved)
router.post("/reviews", async (req, res): Promise<void> => {
  const parsed = CreateReviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [review] = await db
    .insert(reviewsTable)
    .values({ ...parsed.data, approved: false })
    .returning();
  res.status(201).json(toReviewResponse(review));
});

// Admin: list pending reviews
router.get("/reviews/pending", requireAuth, async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(reviewsTable)
    .where(eq(reviewsTable.approved, false))
    .orderBy(reviewsTable.createdAt);
  res.json(ListPendingReviewsResponse.parse(rows.map(toReviewResponse)));
});

// Admin: approve a review
router.patch("/reviews/:id/approve", requireAuth, async (req, res): Promise<void> => {
  const params = ApproveReviewParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [review] = await db
    .update(reviewsTable)
    .set({ approved: true })
    .where(eq(reviewsTable.id, params.data.id))
    .returning();
  if (!review) {
    res.status(404).json({ error: "Review not found" });
    return;
  }
  res.json(ApproveReviewResponse.parse(toReviewResponse(review)));
});

// Admin: update a review
router.patch("/reviews/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateReviewParams.safeParse(req.params);
  const body = UpdateReviewBody.safeParse(req.body);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  if (!body.success) { res.status(400).json({ error: body.error.message }); return; }
  const [review] = await db
    .update(reviewsTable)
    .set(body.data)
    .where(eq(reviewsTable.id, params.data.id))
    .returning();
  if (!review) { res.status(404).json({ error: "Review not found" }); return; }
  res.json(UpdateReviewResponse.parse(toReviewResponse(review)));
});

// Admin: delete a review
router.delete("/reviews/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteReviewParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db
    .delete(reviewsTable)
    .where(eq(reviewsTable.id, params.data.id))
    .returning();
  if (!deleted) {
    res.status(404).json({ error: "Review not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;

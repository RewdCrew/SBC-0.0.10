import { Router, type IRouter } from "express";
import { clerkClient } from "@clerk/express";

const router: IRouter = Router();

/**
 * POST /api/admin/setup
 * One-time bootstrap endpoint — creates the first admin invitation.
 * Permanently returns 403 once any user account exists in Clerk.
 * No auth required (by design — there are no users yet).
 */
router.post("/admin/setup", async (req, res): Promise<void> => {
  const { email } = req.body as { email?: string };

  if (!email || typeof email !== "string" || !email.includes("@")) {
    res.status(400).json({ error: "Giltig e-postadress krävs" });
    return;
  }

  try {
    const existing = await clerkClient.users.getUserList({ limit: 1 });
    if (existing.totalCount > 0) {
      res.status(403).json({
        error: "Setup är redan genomförd. Använd admin-panelen för att bjuda in fler.",
      });
      return;
    }

    await clerkClient.invitations.createInvitation({
      emailAddress: email.trim().toLowerCase(),
      ignoreExisting: true,
    });

    res.json({ success: true });
  } catch (err: any) {
    const message: string =
      err?.errors?.[0]?.longMessage ?? err?.message ?? "Kunde inte skicka inbjudan";
    res.status(400).json({ error: message });
  }
});

/**
 * GET /api/admin/setup/status
 * Returns whether setup has already been completed (any users exist).
 */
router.get("/admin/setup/status", async (_req, res): Promise<void> => {
  try {
    const existing = await clerkClient.users.getUserList({ limit: 1 });
    res.json({ setupComplete: existing.totalCount > 0 });
  } catch {
    res.status(500).json({ error: "Kunde inte kontrollera status" });
  }
});

export default router;

import { Router, type IRouter } from "express";
import { getAuth, clerkClient } from "@clerk/express";
import setupRouter from "./setup";

// Mount the unauthenticated setup routes first
export { setupRouter };

const router: IRouter = Router();

function requireAuth(req: any, res: any, next: any) {
  const auth = getAuth(req);
  if (!auth?.userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

router.post("/admin/invite", requireAuth, async (req, res): Promise<void> => {
  const { email } = req.body as { email?: string };

  if (!email || typeof email !== "string" || !email.includes("@")) {
    res.status(400).json({ error: "Giltig e-postadress krävs" });
    return;
  }

  try {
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

router.get("/admin/users", requireAuth, async (_req, res): Promise<void> => {
  try {
    const response = await clerkClient.users.getUserList({ limit: 100, orderBy: "-created_at" });
    const users = response.data.map((u) => ({
      id: u.id,
      email: u.emailAddresses[0]?.emailAddress ?? "",
      firstName: u.firstName,
      lastName: u.lastName,
      createdAt: u.createdAt,
      lastSignInAt: u.lastSignInAt,
    }));
    res.json(users);
  } catch (err: any) {
    res.status(500).json({ error: "Kunde inte hämta användare" });
  }
});

export default router;

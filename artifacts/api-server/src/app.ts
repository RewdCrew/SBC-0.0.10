import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import { clerkMiddleware } from "@clerk/express";
import { publishableKeyFromHost } from "@clerk/shared/keys";
import path from "path";
import fs from "fs";
import {
  CLERK_PROXY_PATH,
  clerkProxyMiddleware,
  getClerkProxyHost,
} from "./middlewares/clerkProxyMiddleware";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();
const isProd = process.env.NODE_ENV === "production";

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);

app.use(CLERK_PROXY_PATH, clerkProxyMiddleware());

const corsOrigin = isProd
  ? [
      "https://swedishbeatbox.se",
      "https://www.swedishbeatbox.se",
      ...(process.env.RENDER_EXTERNAL_URL ? [process.env.RENDER_EXTERNAL_URL] : []),
    ]
  : true;

app.use(cors({ credentials: true, origin: corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  clerkMiddleware((req) => ({
    publishableKey: publishableKeyFromHost(
      getClerkProxyHost(req) ?? "",
      process.env.CLERK_PUBLISHABLE_KEY,
    ),
  })),
);

// Serve built frontend static files in production
const frontendDist = process.env.FRONTEND_DIST_PATH
  ?? path.resolve(__dirname, "../../sbc-website/dist/public");

if (isProd && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist, { index: false }));
  logger.info({ frontendDist }, "Serving static frontend");
}

app.use("/api", router);

// SPA fallback — serve index.html for all non-API routes in production
if (isProd) {
  const indexHtml = path.join(frontendDist, "index.html");
  app.use((_req, res) => {
    if (fs.existsSync(indexHtml)) {
      res.sendFile(indexHtml);
    } else {
      res.status(404).send("Not found");
    }
  });
}

export default app;

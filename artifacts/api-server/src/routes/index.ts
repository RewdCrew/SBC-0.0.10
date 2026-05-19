import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bookingsRouter from "./bookings";
import productsRouter from "./products";
import videosRouter from "./videos";
import presskitRouter from "./presskit";
import contentRouter from "./content";
import seoRouter from "./seo";
import analyticsRouter from "./analytics";
import beatboxersRouter from "./beatboxers";
import adminRouter, { setupRouter } from "./admin";
import pushRouter from "./push";
import reviewsRouter from "./reviews";

const router: IRouter = Router();

router.use(healthRouter);
router.use(bookingsRouter);
router.use(productsRouter);
router.use(videosRouter);
router.use(presskitRouter);
router.use(contentRouter);
router.use(seoRouter);
router.use(analyticsRouter);
router.use(beatboxersRouter);
router.use(setupRouter);
router.use(adminRouter);
router.use(pushRouter);
router.use(reviewsRouter);

export default router;

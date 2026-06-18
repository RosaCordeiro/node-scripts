import { Router } from "express";
import { outrosRouter } from "./outros.routes";
import { appRouter } from "./app";
import { estoqueRouter } from "./estoque.routes";

const router = Router();

router.use('/', outrosRouter);
router.use('/estoque', estoqueRouter)
router.use('/app', appRouter);

export { router };
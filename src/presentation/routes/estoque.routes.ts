import { Router } from "express";
import VerificaFalhasTransferenciaSAPController from '../controllers/verifica-falhas-transferencia-sap.controller';

const estoqueRouter = Router();

const verificaFalhasTransferenciaSAPController =
    new VerificaFalhasTransferenciaSAPController();
estoqueRouter.get(
    "/verificaFalhasTransferenciaSAP",
    verificaFalhasTransferenciaSAPController.handle
);

export { estoqueRouter };
import VerificaFalhasTransferenciaSAPUseCase from "@/core/application/useCases/VerificaFalhasTransferenciaSAPUseCase";
import { Request, Response } from "express";

class VerificaFalhasTransferenciaSAPController {
    async handle(request: Request, response: Response): Promise<any> {
        try {
            const verificaFalhasTransferenciaSAPUseCase = new VerificaFalhasTransferenciaSAPUseCase()

            const { dhReferencia, cdProduto, cdProdutoSAP, deposito } = request.query as unknown as { dhReferencia: string, cdProduto: string, cdProdutoSAP: string, deposito: string }

            await verificaFalhasTransferenciaSAPUseCase.execute(new Date(dhReferencia), Number(cdProduto), deposito, cdProdutoSAP).then(result => {
                return response.status(200).json(result)
            })
        } catch (error) {
            console.error('Erro ao verificar falhas de transferência SAP:', error);
            return response.status(400).json(`Erro: ${error.message}`)
        }
    }
}

export default VerificaFalhasTransferenciaSAPController
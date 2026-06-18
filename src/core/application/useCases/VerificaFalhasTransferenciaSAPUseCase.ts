import PosicaoSaldoSAPRepository from "@/core/domain/repositories/PosicaoSaldoSAPRepository"

class VerificaFalhasTransferenciaSAPUseCase {
    
    async execute(dhReferencia: Date, cdProduto: number, deposito: string, cdProdutoSAP: string): Promise<any> {
        const posicaoSaldoSAPRepository = new PosicaoSaldoSAPRepository()

        const saldoSAP = await posicaoSaldoSAPRepository.consultar(dhReferencia, cdProduto, deposito, cdProdutoSAP)
    
        return saldoSAP
    }
}

export default VerificaFalhasTransferenciaSAPUseCase
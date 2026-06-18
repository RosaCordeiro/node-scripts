import { ApiEstoqueClient } from "@/infraestructure/http/clients/api-estoque.client"

class PosicaoSaldoSAPRepository  {
    async consultar(dhReferencia: Date, produto: number, deposito: string, cdProdutoSAP: string): Promise<any> {
        const apiEstoqueClient = new ApiEstoqueClient()

        return await apiEstoqueClient.consultarSaldoSAP(dhReferencia, produto, deposito, cdProdutoSAP)
    }
}

export default PosicaoSaldoSAPRepository
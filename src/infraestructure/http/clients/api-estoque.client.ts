import { EstoqueService } from "@/core/domain/services/EstoqueService"
import axios from "axios"

export class ApiEstoqueClient implements EstoqueService {
    async consultarSaldoSAP(dhReferencia: Date, produto: number, deposito: string, cdProdutoSAP: string): Promise<number> {

        const response = await axios.get(
            `http://${process.env.API_ESTOQUE_URL}/saldo/consultarSaldoSAP`,
            {
                params: {
                    dhReferencia,
                    produto,
                    deposito,
                    cdProdutoSAP
                }
            }
        )

        return response.data
    }

    async consultarDiferencaEstoquesWMSSAPPosicao(dataMinima: Date, porDeposito: string, cdProduto: number, mostrarApenasDiferentes: string, )

}

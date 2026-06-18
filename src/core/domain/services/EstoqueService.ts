export interface EstoqueService {
    consultarSaldoSAP(dhReferencia: Date, produto: number, deposito: string, cdProdutoSAP: string): Promise<number>
}
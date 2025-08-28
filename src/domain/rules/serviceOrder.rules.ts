import { serviceOrderStatus } from '../enums/serviceOrderStatus'
import { ServiceOrder } from '../schemas/serviceOrder'

const transicoesPermitidas = {
    recebida: ['em_diagnostico'],
    em_diagnostico: ['aguardando_aprovacao'],
    aguardando_aprovacao: ['em_execucao'],
    em_execucao: ['finalizada'],
    finalizada: ['entregue'],
    entregue: []
}

export function mudarStatus(os: ServiceOrder, novoStatus: typeof serviceOrderStatus) {
    // @ts-ignore
    if (!transicoesPermitidas[os.status].includes(novoStatus)) {
        throw new Error(`Transição inválida de ${os.status} para ${novoStatus}`)
    }
    return { ...os, status: novoStatus, updatedAt: new Date() }
}

import {serviceOrderRepository} from '../../interfaces/database/repositories/serviceOrder.repository'
import {createServiceOrderSchema, ServiceOrder} from '../../domain/schemas/serviceOrder'
import {serviceOrderStatus} from '../../domain/enums/serviceOrderStatus'
import {StubNotificationAdapter} from "../../interfaces/notifications/notificationAdapter";
import {BadRequestError} from "../../shared/errors/ApiError";
import {serviceOrderPartsRepository} from "../../interfaces/database/repositories/serviceOrderPart.repository";
import {serviceOrderServicesRepository} from "../../interfaces/database/repositories/serviceOrderService.repository";

const notification = new StubNotificationAdapter()

export const serviceOrderService = {


    async criarOS(data: Omit<ServiceOrder, 'id' | 'createdAt' | 'updatedAt'>) {

        const numeroOS = await this.gerarNumeroOS()

        const now = new Date()
        const os = createServiceOrderSchema.parse({
            ...data,
            numberOS: numeroOS,
            status: serviceOrderStatus.RECEBIDA,
            openDate: now,
            createdAt: now,
            updatedAt: now
        })

        await serviceOrderRepository.create(os)

        await notification.sendSMS('mecanico_telefone', `Nova OS ${os.numberOS} criada.`)

        return os
    },

    async listarOS() {
      return await serviceOrderRepository.list()
    },

    async findById(id: string) {
      return await serviceOrderRepository.findById(id)
    },

    async iniciarDiagnostico(id: string) {
        return this.changeStatus(id, serviceOrderStatus.EM_DIAGNOSTICO)
    },

    async gerarOrcamento(
        id: string,
        diagnostico: string,
    ) {
        const os = await serviceOrderRepository.findById(id)
        if (!os) throw new Error('OS não encontrada')

        if (os.status !== 'em_diagnostico')
            throw new Error('OS deve estar em diagnóstico para gerar orçamento')

        const pecas = await serviceOrderPartsRepository.listByOrdemServicoId(id)
        const totalPecas = pecas.reduce((acc, peca) => acc + peca.quantidade * Number(peca.precoUnitario), 0)

        const servicos = await serviceOrderServicesRepository.listByOrdemServicoId(id)
        const totalServicos = servicos.reduce((acc, serv) => acc + Number(serv.preco), 0)

        const valorOrcamento = totalPecas + totalServicos

        await serviceOrderRepository.update(id, {
            diagnosis: diagnostico,
            budgetValue: valorOrcamento
        })

        return this.changeStatus(id, serviceOrderStatus.AGUARDANDO_APROVACAO)
    },

    async aprovarOrcamento(id: string) {
        const os = await serviceOrderRepository.findById(id)
        if (!os) throw new Error('OS não encontrada')

        if (os.status !== 'aguardando_aprovacao')
            throw new Error('OS deve estar aguardando aprovação para aprovar')

        return this.changeStatus(id, serviceOrderStatus.APROVADO)
    },

    async rejeitarOrcamento(id: string) {
        const os = await serviceOrderRepository.findById(id)
        if (!os) throw new Error('OS não encontrada')

        if (os.status !== 'aguardando_aprovacao')
            throw new Error('OS deve estar aguardando aprovação para rejeitar')

        await this.changeStatus(id, serviceOrderStatus.REJEITADO)

        await this.finalizarServico(id)
    },

    async iniciarExecucao(id: string) {
        return this.changeStatus(id, serviceOrderStatus.EM_EXECUCAO)
    },

    async finalizarServico(id: string) {
        const os = await serviceOrderRepository.findById(id)
        if (!os) throw new Error('OS não encontrada')

        if (os.status !== 'em_execucao')
            throw new Error('OS deve estar em execução para finalizar')

        const dataConclusao = new Date()

        await serviceOrderRepository.update(id, { conclusionDate: dataConclusao })

        await this.changeStatus(id, serviceOrderStatus.FINALIZADA)

        await this.entregarOS(id)
    },

    async entregarOS(id: string) {
        const os = await serviceOrderRepository.findById(id)
        if (!os) throw new Error('OS não encontrada')

        if (os.status !== 'finalizada')
            throw new Error('OS deve estar finalizada para entrega')

        return this.changeStatus(id, serviceOrderStatus.ENTREGUE)
    },

    async changeStatus(id: string, novoStatus: serviceOrderStatus) {
        const os = await serviceOrderRepository.findById(id)
        if (!os) throw new Error('OS não encontrada')

        const status = Object.values(serviceOrderStatus)

        const isAValidStatus = status.includes(novoStatus)
        if (!isAValidStatus) throw new BadRequestError()

        os.status = novoStatus
        os.updatedAt = new Date()

        await serviceOrderRepository.update(id, os)

        if (novoStatus === serviceOrderStatus.EM_DIAGNOSTICO) {
            await notification.sendSMS('cliente_telefone', `OS ${os.numberOS} está em diagnóstico.`)
        }

        if (novoStatus === serviceOrderStatus.AGUARDANDO_APROVACAO) {
            await notification.sendSMS('cliente_telefone', `OS ${os.numberOS} está aguardando sua aprovação.`)
        }

        if (novoStatus === serviceOrderStatus.APROVADO) {
            await notification.sendSMS('mecanico_telefone', `OS ${os.numberOS} aprovada pelo cliente.`)
        }

        if (novoStatus === serviceOrderStatus.REJEITADO) {
            await notification.sendSMS('mecanico_telefone', `OS ${os.numberOS} rejeitado pelo cliente.`)
        }

        if (novoStatus === serviceOrderStatus.EM_EXECUCAO) {
            await notification.sendSMS('cliente_telefone', `OS ${os.numberOS} está em execução.`)
        }

        if (novoStatus === serviceOrderStatus.FINALIZADA) {
            await notification.sendSMS('cliente_telefone', `OS ${os.numberOS} está finalizada, por favor retirar seu veiculo.`)
        }

        if (novoStatus === serviceOrderStatus.ENTREGUE) {
            await notification.sendSMS('mecanico_telefone', `OS ${os.numberOS} está encerrada, veiculo entregue.`)
        }

        return os
    },

    async gerarNumeroOS(): Promise<string> {
        const countResult = await serviceOrderRepository.count()
        return (countResult + 1).toString().padStart(6, '0')
    },

}

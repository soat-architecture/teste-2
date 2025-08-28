
import { CreateServiceOrderInput, ServiceOrder } from "../../domain/schemas/serviceOrderParts";
import { serviceOrderServicesRepository } from "../../interfaces/database/repositories/serviceOrderService.repository";
import { partRepository } from "../../interfaces/database/repositories/part.repository";

export const serviceOrderServiceService = {
    async create(serviceOrderId: string, partsId: {id: string, quantity: number}[]): Promise<ServiceOrder[]> {

        let partCreate: CreateServiceOrderInput[]

        for (const partId of partsId) {
            const partFound = await partRepository.find(partId.id)
            if (!partFound) {
                throw new Error('Service not found')
            }

            const total = partFound.unitPrice * partId.quantity
            // @ts-ignore
            partCreate.push({serviceOrderID: serviceOrderId, serviceId: serviceFound.id, unityPrice: partFound.unitPrice, quantity: partId.quantity, total: total})
        }

        let partCreated: ServiceOrder[]

        // @ts-ignore
        for (const part of partCreate) {
            // @ts-ignore
            partCreate.push(await serviceOrderServicesRepository.create(part))
        }

        // @ts-ignore
        return serviceCreate
    },
}

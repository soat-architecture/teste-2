
import { CreateServiceOrderInput, ServiceOrder } from "../../domain/schemas/serviceOrderService";
import { serviceOrderServicesRepository } from "../../interfaces/database/repositories/serviceOrderService.repository";
import {serviceRepository} from "../../interfaces/database/repositories/service.repository";

export const serviceOrderServiceService = {
    async create(serviceOrderId: string, servicesId: string[]): Promise<ServiceOrder[]> {

        let serviceCreate: CreateServiceOrderInput[]

        for (const serviceId of servicesId) {
            const serviceFound = await serviceRepository.find(serviceId)
            if (!serviceFound) {
                throw new Error('Service not found')
            }
            // @ts-ignore
            serviceCreate.push({serviceOrderID: serviceOrderId, serviceId: serviceFound.id, price: serviceFound.value})
        }

        let serviceCreated: ServiceOrder[]

        // @ts-ignore
        for (const service of serviceCreate) {
            // @ts-ignore
            serviceCreated.push(await serviceOrderServicesRepository.create(service))
        }

        // @ts-ignore
        return serviceCreated
    },
}

import { knex } from '../db'
import {ServiceOrder, CreateServiceOrderInput} from '../../../domain/schemas/serviceOrderService'

const table = 'serviceOrdersServices'

export const serviceOrderServicesRepository = {

    async create(data: CreateServiceOrderInput): Promise<ServiceOrder> {
        const [os] = await knex(table).insert(data).returning('*')
        return os
    },

    async findById(id: string): Promise<ServiceOrder | null> {
        return knex(table).where({ id }).first()
    },

    async update(id: string, data: Partial<CreateServiceOrderInput>): Promise<ServiceOrder> {
        const [os] = await knex(table).where({ id }).update(data).returning('*')
        return os
    },

    async count(): Promise<number> {
        const [{ count }] = await knex(table).count('*')
        return Number(count)
    },

    async listByOrdemServicoId(serviceOrderID: string) {
        return knex(table).where({ serviceOrderID: serviceOrderID })
    }
}

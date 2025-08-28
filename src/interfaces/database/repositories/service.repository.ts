import {knex} from '../db'
import {CreateServiceInput, Service, UpdateServiceInput} from "../../../domain/schemas/services";

export const serviceRepository = {
    async create(service: CreateServiceInput): Promise<Service> {
        const [newService] = await knex('services').insert(service).returning('*');
        return newService;
    },
    async list(): Promise<Service[]> {
        return knex('services').select("*");
    },
    async find(id: string): Promise<Service> {
        return knex('services').where('id', id).select("*").first();
    },
    async delete(id: string): Promise<number> {
        return knex('services').where('id', id).delete();
    },
    async update(id: string, service: UpdateServiceInput): Promise<Service> {
        return knex('services').where('id', id).update(service);
    }
}
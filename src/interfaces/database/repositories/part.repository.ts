import {knex} from '../db'
import {CreatePartInput, Part, UpdatePartInput} from "../../../domain/schemas/parts";

export const partRepository = {
    async create(part: CreatePartInput): Promise<Part> {
        const [newPart] = await knex('parts').insert(part).returning('*');
        return newPart;
    },
    async list(): Promise<Part[]> {
        return knex('parts').select("*");
    },
    async find(id: string): Promise<Part> {
        return knex('parts').where('id', id).select("*").first();
    },
    async delete(id: string): Promise<number> {
        return knex('parts').where('id', id).delete();
    },
    async update(id: string, service: UpdatePartInput): Promise<Part> {
        return knex('parts').where('id', id).update(service);
    }
}
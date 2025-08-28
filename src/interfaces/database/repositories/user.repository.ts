import {knex} from '../db'
import {User} from '../../../domain/schemas/user'

export const userRepository = {
    async create(user: User): Promise<User> {
        const [newUser] = await knex('users').insert(user).returning(["id", "name", "document", "role_id", "role_name"] );
        return newUser;
    },
    async list(): Promise<User[]> {
        return knex('users').select("*");
    },
    async find(id: string): Promise<User> {
        return knex('users').where('id', id).select("*").first();
    },
    async delete(id: string): Promise<number> {
        return knex('users').where('id', id).delete();
    },
    async update(id: string, user: User): Promise<User> {
        return knex('users').where('id', id).update(user);
    },
    async getClientWithVehicles(userDocument: string) {
        const user = await knex('users').where('document', userDocument).first("*");
        if (!user) return null;

        const vehicles = await knex('vehicles').where('ownerId', user.id);

        return {
            ...user,
            vehicles,
        };
    }

}
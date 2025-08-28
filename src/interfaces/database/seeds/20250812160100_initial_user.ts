import { Knex } from "knex";
import bcrypt from "bcrypt";

export async function seed(knex: Knex): Promise<void> {
    console.log('Seeding user...')

    const hasAnyInfo = await knex('users').first()

    if (!hasAnyInfo) {
        await knex('users').del()

        const passwordHash = await bcrypt.hash('admin', 10)

        const roleAdmin = await knex('roles').select('id').where('name', 'admin').first()

        if (!roleAdmin) {
            throw new Error('Role admin não encontrada. Execute a seed de roles primeiro.')
        }

        await knex('users').insert({
            name: 'admin',
            document: '11111111111',
            password: passwordHash,
            role_id: roleAdmin.id,
        })
    }
};

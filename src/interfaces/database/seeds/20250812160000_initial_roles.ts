import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    console.log('Seeding roles...')
    const hasAnyInfo = await knex('roles').where('name', 'admin').first()

    if (!hasAnyInfo) {
        await knex('roles').del()

        const roles = [
            { name: 'admin', description: 'Administrador' },
            { name: 'receptionist', description: 'Recepcionista' },
            { name: 'mechanic', description: 'Mecânico' },
            { name: 'logistic', description: 'Logística' },
            { name: 'client', description: 'Cliente' },
        ]
        await knex('roles').insert(roles)
    }


}

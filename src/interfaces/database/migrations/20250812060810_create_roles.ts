import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('roles', (table) => {
        console.log("Criando a tabela 'roles'...")
        table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
        table.string('name').notNullable().unique()    // ex: admin, client, mechanic
        table.string('description').nullable()
    })
}


export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTableIfExists('roles')
}


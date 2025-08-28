import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.alterTable('users', (table) => {
        console.log("Alterando a tabela 'users'...")
        table.uuid('role_id').nullable()
    })

    await knex.schema.alterTable('users', (table) => {
        table.foreign('role_id').references('roles.id')
    })
}


export async function down(knex: Knex): Promise<void> {
    await knex.schema.alterTable('users', (table) => {
        table.dropForeign(['role_id'])
        table.dropColumn('role_id')
    })

    await knex.schema.dropTableIfExists('roles')
}


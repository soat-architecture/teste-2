import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('serviceOrdersServices', (table) => {
        console.log("Criando a tabela 'serviceOrdersServices'...")
        table.uuid('id').primary()
        table.uuid('serviceOrderId').notNullable().references('id').inTable('serviceOrders').onDelete('CASCADE')
        table.uuid('serviceId').notNullable().references('id').inTable('services')
        table.decimal('price', 10, 2).notNullable()
        table.timestamps(true, true)
    })
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTableIfExists('serviceOrdersServices');
}


import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('serviceOrderParts', (table) => {
        console.log("Criando a tabela 'serviceOrderParts'...")
        table.uuid('id').primary()
        table.uuid('serviceOrderId').notNullable().references('id').inTable('serviceOrder').onDelete('CASCADE')
        table.uuid('partId').notNullable().references('id').inTable('parts')
        table.integer('quantity').notNullable()
        table.decimal('unityPrice', 10, 2).notNullable()
        table.decimal('total', 10, 2).notNullable()
        table.timestamps(true, true)
    })
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTableIfExists('serviceOrdersParts');
}


import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable('serviceOrders', (table) => {
        table.uuid('id').primary()
        table.string('numberOS', 20).notNullable()
        table.uuid('clientId').notNullable().references('id').inTable('clients')
        table.uuid('vehicleId').notNullable().references('id').inTable('vehicles')
        table.uuid('serviceResponsible').references('id').inTable('clients')
        table.enu('status', [
            'recebida',
            'em_diagnostico',
            'aguardando_aprovacao',
            'aprovado',
            'rejeitado',
            'em_execucao',
            'finalizada',
            'entregue'
        ]).notNullable().defaultTo('recebida')

        table.text('problemDescription').notNullable()
        table.text('diagnosis')

        table.decimal('budgetValue', 10, 2)

        table.timestamp('openDate')
        table.timestamp('conclusionDate')

        table.timestamp('createdAt').defaultTo(knex.fn.now())
        table.timestamp('updatedAt').defaultTo(knex.fn.now())
    })
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTableIfExists('serviceOrders');
}


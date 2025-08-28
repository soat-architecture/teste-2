import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('vehicles', (table) => {
        console.log("Criando a tabela 'vehicles'...");
        table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
        table.string('brand', 255).notNullable();
        table.string('model', 255).notNullable();
        table.string('licensePlate').notNullable().unique();
        table.uuid('ownerId').notNullable().references('id').inTable('clients').onDelete('CASCADE');
        table.timestamps(true, true);
    });
}


export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable('vehicles');
}


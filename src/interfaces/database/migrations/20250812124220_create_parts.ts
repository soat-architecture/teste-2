import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable('parts', (table) => {
        table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()')); // id UUID
        table.string('name', 255).notNullable(); // nome
        table.text('description').nullable(); // descrição
        table.decimal('unitPrice', 10, 2).notNullable(); // preço unitário
        table.integer('stockQuantity').notNullable(); // quantidade em estoque
        table.integer('minQuantity').notNullable(); // quantidade mínima
        table.timestamps(true, true); // created_at, updated_at
    });
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTableIfExists('parts');
}


import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("users", (table) => {
        console.log("Criando a tabela 'users'...");
        table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
        table.string("name", 255).notNullable();
        table.string("document").unique().notNullable();
        table.string("password").unique().notNullable();
        table.timestamps(true, true);
    });
}

export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable("users");
}

import type { Knex } from 'knex'
import path from 'path'

const sharedConfig: Knex.Config = {

    client: 'pg',
    connection: {
        connectionString: process.env.DATABASE_URL as string,
        statement_timeout: 2000,
    },
    migrations: {
        directory: path.resolve(__dirname, "./src/interfaces/database/migrations"),
        extension: "ts",
        tableName: 'knex_migrations',
    },
    seeds: {
        directory: path.resolve(__dirname, "./src/interfaces/database/seeds"),
    },
};

const config: { [key: string]: Knex.Config } = {
    development: {
        ...sharedConfig,
    },
    test: {
        ...sharedConfig,
        connection: process.env.DATABASE_TEST_URL as string,
        pool: {
            ...sharedConfig.pool,
            min: 1,
            max: 5,
        },
    },
    staging: {
        ...sharedConfig,
    },
    production: {
        ...sharedConfig,
    },
};

export default config;
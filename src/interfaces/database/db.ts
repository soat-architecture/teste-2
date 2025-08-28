import Knex from 'knex';
import knexfile from '../../../knexfile';

const environment = process.env.NODE_ENV || 'development';
const config = knexfile[environment];

export const knex = Knex(config);
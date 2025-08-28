#!/bin/sh

echo "Esperando o banco de dados..."
npx wait-port db:5432

echo "Banco disponível. Rodando migrations..."
npx knex migrate:latest

echo "Rodando as seeds..."
npx knex seed:run

echo "Iniciando a aplicação..."
npm run dev

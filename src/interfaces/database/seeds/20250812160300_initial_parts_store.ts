import { Knex } from "knex";
import {v4 as uuidv4} from "uuid";

export async function seed(knex: Knex): Promise<void> {
    const hasAnyInfo = await knex('parts').first()

    if (!hasAnyInfo) {
        await knex('parts').del()

        const partsNames = [
            'Filtro de óleo',
            'Pastilha de freio',
            'Correia dentada',
            'Bateria 60Ah',
            'Amortecedor dianteiro',
            'Velas de ignição',
            'Farol dianteiro',
            'Radiador',
            'Bomba de combustível',
            'Disco de freio'
        ]

        const parts = partsNames.map(name => ({
            id: uuidv4(),
            name,
            quantity: Math.floor(Math.random() * 150) + 25,
            minQuantity: 10,
            price: Number((Math.random() * 500 + 50).toFixed(2)),
            created_at: new Date()
        }))

        await knex('parts').insert(parts)
    }
};

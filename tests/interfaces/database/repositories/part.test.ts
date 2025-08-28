import { partRepository } from '../../../../src/interfaces/database/repositories/part.repository'

import {v4 as uuidv4} from "uuid";

jest.mock('../../../../src/interfaces/database/db', () => {
    const mockReturning = jest.fn();
    const mockInsert = jest.fn(() => ({
        returning: mockReturning,
    }));
    const mockKnexInstance = jest.fn(() => ({
        insert: mockInsert,
    }));

    return {
        knex: mockKnexInstance,
        mockReturning,
        mockInsert,
    };
});

const { mockReturning, mockInsert, knex } = jest.requireMock('../../../../src/interfaces/database/db');

describe('serviceRepository', () => {

    const validSchemaCreated = {
        name: 'nome da peças',
        description: 'descricao e detalhes do que vem na peca',
        unitPrice: 100.00,
        stockQuantity: 10,
        minQuantity: 3,
    };

    const validSchemaResponse = {
        id: uuidv4(),
        name: 'nome da peças',
        description: 'descricao e detalhes do que vem na peca',
        unitPrice: 100.00,
        stockQuantity: 10,
        minQuantity: 3,
        created_at: new Date(),
        updated_at: new Date()
    };

    beforeEach(()=> {
        jest.clearAllMocks()
    })

    it('creates parts', async () => {
        mockReturning.mockResolvedValueOnce([validSchemaResponse]);

        const result = await partRepository.create(validSchemaCreated);

        expect(knex).toHaveBeenCalledWith('parts');
        expect(mockInsert).toHaveBeenCalledWith(validSchemaCreated);
        expect(result).toMatchObject({
            ...validSchemaResponse,
            created_at: expect.any(Date),
            updated_at: expect.any(Date)
        });
    })

})
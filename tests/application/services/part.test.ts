import { mockCreatePartRepository, mockListPartRepository, mockFindPartRepository, mockDeletePartRepository, mockUpdatePartRepository } from "../../mocks/mocksPart";

jest.mock('../../../src/interfaces/database/repositories/part.repository', () => {
    return {
        partRepository: {
            create: mockCreatePartRepository,
            list: mockListPartRepository,
            find: mockFindPartRepository,
            delete: mockDeletePartRepository,
            update: mockUpdatePartRepository,
        },
    }
});

import { partService } from '../../../src/application/services/part.service'
import {v4 as uuidv4} from "uuid";


describe('partService', () => {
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
    const validSchemaUpdate = {
        name: 'nome da peças',
        description: 'descricao e detalhes do que vem na peca',
        unitPrice: 100.00,
        stockQuantity: 10,
        minQuantity: 3,
    };
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should be create a client', async () => {
        const createdService = { id: uuidv4(), ...validSchemaCreated };
        mockCreatePartRepository.mockResolvedValueOnce(validSchemaResponse);

        const result = await partService.create(validSchemaCreated);

        expect(mockCreatePartRepository).toHaveBeenCalledWith(validSchemaCreated);
        expect(result).toMatchObject({
            ...validSchemaResponse,
            created_at: expect.any(Date),
            updated_at: expect.any(Date)
        });
    });

    it('Should be return a list of clients', async () => {
        mockListPartRepository.mockResolvedValueOnce([]);
        const result = await partService.list();
        expect(mockListPartRepository).toHaveBeenCalled();
        expect(result).toEqual([]);
    })

    it('Should be return a client find by id', async () => {
        const partFind = { id: 'uuid-123', ...validSchemaCreated};
        mockFindPartRepository.mockResolvedValueOnce(partFind);
        const result = await partService.find('uuid-123');
        expect(mockFindPartRepository).toHaveBeenCalled();
        expect(result).toEqual(partFind);
    })

    it('Should be delete a client with receive the id', async () => {
        mockFindPartRepository.mockResolvedValueOnce(validSchemaResponse);
        mockDeletePartRepository.mockResolvedValueOnce({});

        const result = await partService.find(validSchemaResponse.id as string);
        await partService.delete(result.id as string);

        expect(mockDeletePartRepository).toHaveBeenCalled();
    })

    it('Should be update a client with receive the id', async () => {
        const schemaUpdated = { ...validSchemaResponse};

        schemaUpdated.name = "nameChanged"

        mockFindPartRepository.mockResolvedValueOnce(validSchemaResponse);
        mockUpdatePartRepository.mockResolvedValueOnce(schemaUpdated);

        const result = await partService.update(validSchemaResponse.id, schemaUpdated);

        expect(mockUpdatePartRepository).toHaveBeenCalledWith(validSchemaResponse.id, schemaUpdated);
        expect(result).toEqual(schemaUpdated);
        expect(result).toMatchObject({
            ...schemaUpdated,
            created_at: expect.any(Date),
            updated_at: expect.any(Date)
        });
    })
});
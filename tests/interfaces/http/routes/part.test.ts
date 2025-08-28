import request from 'supertest';
import express from 'express';
import {ApiInternalError, BadRequestError} from '../../../../src/shared/errors/ApiError';
import {mockCreatePartService, mockListPartService, mockFindPartService, mockDeletePartService, mockUpdatePartService} from "../../../mocks/mocksPart";


jest.mock('../../../../src/application/services/part.service', () => {
    return {
        partService: {
            create: mockCreatePartService,
            list: mockListPartService,
            find: mockFindPartService,
            delete: mockDeletePartService,
            update: mockUpdatePartService,
        }
    }
});

jest.mock('jsonwebtoken', () => ({
    sign: jest.fn(() => 'fake-jwt-token'),
    verify: jest.fn(() =>
        ({
            id: 'uuid-123',
        } as any)),
}));


// const { mockSelect } = jest.requireMock('../../../mocks/mockKnex');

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
    };
});

const { knex } = jest.requireMock('../../../../src/interfaces/database/db');
import {router} from "../../../../src/interfaces/http/routes";
import {v4 as uuidv4} from "uuid";

const app = express();
app.use(express.json());
app.use("/api", router);

describe('POST /parts', () => {
    let createData = {
        name: 'nome da peças',
        description: 'descricao e detalhes do que vem na peca',
        unitPrice: 100.00,
        stockQuantity: 10,
        minQuantity: 3,
    };
    let responseData = {
        id: uuidv4(),
        name: 'nome da peças',
        description: 'descricao e detalhes do que vem na peca',
        unitPrice: 100.00,
        stockQuantity: 10,
        minQuantity: 3,
        created_at: new Date().toDateString(),
        updated_at: new Date().toDateString()
    };
    const token = 'fake-jwt-token'

    beforeEach(async () => {
        jest.clearAllMocks();
    });


    it('Should be return status 201 for success save client', async () => {
        mockCreatePartService.mockResolvedValueOnce(createData);

        const response = await request(app)
            .post('/api/parts')
            .set('Authorization', `Bearer ${token}`)
            .send(createData);

        expect(response.status).toBe(201);
        expect(response.body).toEqual(createData);
        expect(mockCreatePartService).toHaveBeenCalledWith(createData);
    });

    it('Should be return status 400 for invalid data', async () => {
        let IncorrectArgument = { ...createData };
        IncorrectArgument.name = 'sa';
        const errorDetails = [
            { field: 'name', message: 'Nome deve ter no mínimo 3 caracteres' },
        ];
        mockCreatePartService.mockRejectedValueOnce(
            new BadRequestError('A validação dos dados falhou.', errorDetails)
        );

        const response = await request(app)
            .post('/api/parts')
            .set('Authorization', `Bearer ${token}`)
            .send(IncorrectArgument);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            message: 'A validação dos dados falhou.',
            details: errorDetails,
        });
    });

    it('Should be return status 500 for unexpected errors', async () => {
        mockCreatePartService.mockRejectedValueOnce(new ApiInternalError('Erro inesperado do DB'));

        const response = await request(app)
            .post('/api/parts')
            .set('Authorization', `Bearer ${token}`)
            .send(createData);

        expect(response.status).toBe(500);
        expect(response.body).toEqual({
            message: 'Falha na API',
        });
    });

    it('Should be return status 403 any token', async () => {
        const response = await request(app)
            .post('/api/parts')
            .send({ name: 'John Doe', document: '12345678909' });

        expect(response.status).toBe(403);
        expect(response.body).toEqual({
            message: 'Acesso proibido',
        });
    });

    it('Should be return empty list', async () => {
        mockListPartService.mockResolvedValue([responseData]);

        const response = await request(app)
            .get('/api/parts')
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toEqual([responseData]);
        expect(mockListPartService).toHaveBeenCalled();
    });

    it('Should be return data find by id', async () => {
        mockFindPartService.mockResolvedValueOnce(responseData);

        const response = await request(app)
            .get(`/api/parts/${responseData.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toEqual(responseData);
    });

    it('Should be delete by id', async () => {
        mockDeletePartService.mockResolvedValueOnce({});

        const response = await request(app)
            .delete(`/api/parts/${responseData.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(201);
        expect(response.body).toEqual({});
    });

    it('Should be updated a parts when receive data to update', async () => {
        const dataUpdate = {...createData }
        dataUpdate.name = 'Updated John Doe';
        const dataUpdated = {...responseData }
        dataUpdated.name = dataUpdate.name;
        mockUpdatePartService.mockResolvedValueOnce(dataUpdated);

        const response = await request(app)
            .put(`/api/parts/${responseData.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send(dataUpdate)

        expect(response.status).toBe(201);
        expect(response.body).toEqual(dataUpdated);
    });
});
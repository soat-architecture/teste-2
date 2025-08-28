import request from 'supertest';
import express from 'express';
import {ApiInternalError, BadRequestError} from '../../../../src/shared/errors/ApiError';
import {mockCreateServiceService, mockListServiceService, mockFindServiceService, mockDeleteServiceService, mockUpdateServiceService} from "../../../mocks/mocksServices";


jest.mock('../../../../src/application/services/service.service', () => {
    return {
        serviceService: {
            create: mockCreateServiceService,
            list: mockListServiceService,
            find: mockFindServiceService,
            delete: mockDeleteServiceService,
            update: mockUpdateServiceService,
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

describe('POST /services', () => {
    let createData = {
        name: 'Troca de oleo',
        value: 300.40,
        description: 'teste description for parse',
    };
    let responseData = {
        id: uuidv4(),
        name: 'Troca de oleo',
        value: 300.40,
        description: 'teste description for parse',
        created_at: new Date().toDateString(),
        updated_at: new Date().toDateString()
    };
    const token = 'fake-jwt-token'

    beforeEach(async () => {
        jest.clearAllMocks();
    });


    it('Should be return status 201 for success save client', async () => {
        mockCreateServiceService.mockResolvedValueOnce(createData);

        const response = await request(app)
            .post('/api/services')
            .set('Authorization', `Bearer ${token}`)
            .send(createData);

        expect(response.status).toBe(201);
        expect(response.body).toEqual(createData);
        expect(mockCreateServiceService).toHaveBeenCalledWith(createData);
    });

    it('Should be return status 400 for invalid data', async () => {
        let IncorrectArgument = { ...createData };
        IncorrectArgument.name = 'sa';
        const errorDetails = [
            { field: 'name', message: 'Nome deve ter no mínimo 3 caracteres' },
        ];
        mockCreateServiceService.mockRejectedValueOnce(
            new BadRequestError('A validação dos dados falhou.', errorDetails)
        );

        const response = await request(app)
            .post('/api/services')
            .set('Authorization', `Bearer ${token}`)
            .send(IncorrectArgument);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            message: 'A validação dos dados falhou.',
            details: errorDetails,
        });
    });

    it('Should be return status 500 for unexpected errors', async () => {
        mockCreateServiceService.mockRejectedValueOnce(new ApiInternalError('Erro inesperado do DB'));

        const response = await request(app)
            .post('/api/services')
            .set('Authorization', `Bearer ${token}`)
            .send(createData);

        expect(response.status).toBe(500);
        expect(response.body).toEqual({
            message: 'Falha na API',
        });
    });

    it('Should be return status 403 any token', async () => {
        // mockCreateService.mockRejectedValueOnce(new Error('Erro inesperado do DB'));

        const response = await request(app)
            .post('/api/services')
            .send({ name: 'John Doe', document: '12345678909' });

        expect(response.status).toBe(403);
        expect(response.body).toEqual({
            message: 'Acesso proibido',
        });
    });

    it('Should be return list of users', async () => {
        mockListServiceService.mockResolvedValue([responseData]);

        // const resCreate = await request(app)
        //     .post('/api/services')
        //     .set('Authorization', `Bearer ${token}`)
        //     .send(createData);
        //
        //
        // expect(resCreate.status).toBe(201);
        //
        // // mockSelect.mockResolvedValue([responseData])
        // knex.mockReturnValueOnce({
        //     select: jest.fn().mockResolvedValue([{
        //         responseData
        //     }]),
        // });

        const response = await request(app)
            .get('/api/services')
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toEqual([responseData]);
        expect(mockListServiceService).toHaveBeenCalled();
    });

    it('Should be return a find client when send id', async () => {
        mockFindServiceService.mockResolvedValueOnce(responseData);

        const response = await request(app)
            .get(`/api/services/${responseData.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toEqual(responseData);
    });

    it('Should be delete a find client when send id', async () => {
        mockDeleteServiceService.mockResolvedValueOnce({});

        const response = await request(app)
            .delete(`/api/services/${responseData.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(201);
        expect(response.body).toEqual({});
    });

    it('Should be updated a client when receive data to update', async () => {
        const userUpdate = {...createData }
        userUpdate.name = 'Updated John Doe';
        const userDTOUpdated = {...responseData }
        userDTOUpdated.name = userUpdate.name;
        mockUpdateServiceService.mockResolvedValueOnce(userDTOUpdated);

        const response = await request(app)
            .put(`/api/services/${responseData.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send(userUpdate)

        expect(response.status).toBe(201);
        expect(response.body).toEqual(userDTOUpdated);
    });
});
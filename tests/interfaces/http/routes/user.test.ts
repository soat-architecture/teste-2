import request from 'supertest';
import express from 'express';
import {ApiInternalError, BadRequestError} from '../../../../src/shared/errors/ApiError';
import {mockCreateUserService, mockListUserService, mockFindUserService, mockDeleteUserService, mockUpdateUserService} from "../../../mocks/mocksUsers";


jest.mock('../../../../src/application/services/user.service', () => {
    return {
        userService: {
            create: mockCreateUserService,
            list: mockListUserService,
            find: mockFindUserService,
            delete: mockDeleteUserService,
            update: mockUpdateUserService,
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

const app = express();
app.use(express.json());
app.use("/api", router);

describe('POST /users', () => {
    let userData = {
        name: 'John Doe',
        document: '11100022244',
        password: '12345678',
        role_id: '15fcb5e5-374e-4e0b-9a03-c7411dee8760'
    };
    let userDTOData = {
        id: 'uuid-123',
        name: 'John Doe',
        document: '11100022244',
        role_id: '15fcb5e5-374e-4e0b-9a03-c7411dee8760'
    };
    const token = 'fake-jwt-token'

    beforeEach(async () => {
        jest.clearAllMocks();
    });


    it('Should be return status 201 for success save client', async () => {
        mockCreateUserService.mockResolvedValueOnce(userData);

        const response = await request(app)
            .post('/api/users')
            .set('Authorization', `Bearer ${token}`)
            .send(userData);

        expect(response.status).toBe(201);
        expect(response.body).toEqual(userData);
        expect(mockCreateUserService).toHaveBeenCalledWith(userData);
    });

    it('Should be return status 400 for invalid data', async () => {
        let userWithIncorrectName = { ...userData };
        userWithIncorrectName.name = 'sa';
        const errorDetails = [
            { field: 'name', message: 'Nome deve ter no mínimo 3 caracteres' },
        ];
        mockCreateUserService.mockRejectedValueOnce(
            new BadRequestError('A validação dos dados falhou.', errorDetails)
        );

        const response = await request(app)
            .post('/api/users')
            .set('Authorization', `Bearer ${token}`)
            .send(userWithIncorrectName);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            message: 'A validação dos dados falhou.',
            details: errorDetails,
        });
    });

    it('Should be return status 500 for unexpected errors', async () => {
        mockCreateUserService.mockRejectedValueOnce(new ApiInternalError('Erro inesperado do DB'));

        const response = await request(app)
            .post('/api/users')
            .set('Authorization', `Bearer ${token}`)
            .send(userData);

        expect(response.status).toBe(500);
        expect(response.body).toEqual({
            message: 'Falha na API',
        });
    });

    it('Should be return status 403 any token', async () => {
        // mockCreateUser.mockRejectedValueOnce(new Error('Erro inesperado do DB'));

        const response = await request(app)
            .post('/api/users')
            .send({ name: 'John Doe', document: '12345678909' });

        expect(response.status).toBe(403);
        expect(response.body).toEqual({
            message: 'Acesso proibido',
        });
    });

    it('Should be return list of users', async () => {
        mockListUserService.mockResolvedValue([userDTOData]);

        // const resCreate = await request(app)
        //     .post('/api/users')
        //     .set('Authorization', `Bearer ${token}`)
        //     .send(userData);
        //
        //
        // expect(resCreate.status).toBe(201);
        //
        // // mockSelect.mockResolvedValue([userDTOData])
        // knex.mockReturnValueOnce({
        //     select: jest.fn().mockResolvedValue([{
        //         userDTOData
        //     }]),
        // });

        const response = await request(app)
            .get('/api/users')
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toEqual([userDTOData]);
        expect(mockListUserService).toHaveBeenCalled();
    });

    it('Should be return a find client when send id', async () => {
        mockFindUserService.mockResolvedValueOnce(userDTOData);

        const response = await request(app)
            .get(`/api/users/${userDTOData.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toEqual(userDTOData);
    });

    it('Should be delete a find client when send id', async () => {
        mockDeleteUserService.mockResolvedValueOnce({});

        const response = await request(app)
            .delete(`/api/users/${userDTOData.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(201);
        expect(response.body).toEqual({});
    });

    it('Should be updated a client when receive data to update', async () => {
        const userUpdate = {...userData }
        userUpdate.name = 'Updated John Doe';
        const userDTOUpdated = {...userDTOData }
        userDTOUpdated.name = userUpdate.name;
        mockUpdateUserService.mockResolvedValueOnce(userDTOUpdated);

        const response = await request(app)
            .put(`/api/users/${userDTOData.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send(userUpdate)

        expect(response.status).toBe(201);
        expect(response.body).toEqual(userDTOUpdated);
    });
});
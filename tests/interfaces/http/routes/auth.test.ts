import request from 'supertest';
import bcrypt from 'bcrypt';
import express from "express";
import { mockCreateUserService, mockListUserService } from '../../../mocks/mocksUsers'

jest.mock('../../../../src/application/services/user.service', () => {
    return {
        userService: {
            create: mockCreateUserService,
            list: mockListUserService,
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


describe('Auth flow', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should be create client and login and test the middleware', async () => {
        const senhaHash = await bcrypt.hash('12345678', 10);
        const clientData = {
            name: 'Cliente Teste',
            password: '12345678',
            document: '12345678901',
            role_id: '15fcb5e5-374e-4e0b-9a03-c7411dee8760'
        };
        const token = 'fake-jwt-token'

        mockCreateUserService.mockResolvedValue(clientData);

        const resCreate = await request(app)
            .post('/api/users')
            .set('Authorization', `Bearer ${token}`)
            .send(clientData);


        expect(resCreate.status).toBe(201);

        knex.mockReturnValueOnce({
            where: jest.fn().mockReturnThis(),
            first: jest.fn().mockResolvedValue({
                id: 1,
                password: senhaHash,
            }),
        });

        const resLogin = await request(app)
            .post('/api/auth/')
            .send({ document: clientData.document, password: '12345678' });

        expect(resLogin.status).toBe(200);
        expect(resLogin.body.token).toBeDefined();

        const resProtected = await request(app)
            .get('/api/users')
            .set('Authorization', `Bearer ${resLogin.body.token}`);

        expect(resProtected.status).toBe(200);
    });

    it('should be error when login with wrong password', async () => {
        (knex as any).mockReturnValueOnce({
            where: jest.fn().mockReturnThis(),
            first: jest.fn().mockResolvedValue({
                id: 1,
                password: await bcrypt.hash('123456', 10),
            }),
        });

        const res = await request(app)
            .post('/api/auth/')
            .send({ document: '12345678901', password: 'errada' });

        expect(res.status).toBe(401);
    });
});
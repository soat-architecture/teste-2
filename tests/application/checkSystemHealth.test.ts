import { checkSystemHealth } from '../../src/application/checkSystemHealth'

import type {Request, Response} from 'express'

jest.mock('../../src/interfaces/database/db', () => {
    const mockKnexRaw = jest.fn();

    return {
        knex: {
            raw: mockKnexRaw,
        },
        mockKnexRaw,
    };
});

const { mockKnexRaw } = jest.requireMock('../../src/interfaces/database/db');
const mockStatus = jest.fn(()=>mockRes);
const mockJson = jest.fn(()=>mockRes);
const mockRes = {
    status: mockStatus,
    json: mockJson,
} as unknown as Response;

const mockReq = {
    params: {},
    body: {}
} as unknown as Request;

beforeEach(() => {
    jest.clearAllMocks();
});


describe('checkSystemHealth', () => {
    it('should be return status 200 and status "ok" when the database is up', async () => {
        mockKnexRaw.mockResolvedValueOnce([]);

        await checkSystemHealth(mockReq, mockRes);

        expect(mockStatus).toHaveBeenCalledWith(200);
        expect(mockJson).toHaveBeenCalledWith({
            status: 'ok',
            db: 'available',
            uptime: expect.any(Number),
            timestamp: expect.any(Date),
        });
    });

    it('should be return status 503 when database is ', async () => {
        mockKnexRaw.mockResolvedValueOnce(null);

        await checkSystemHealth(mockReq, mockRes);

        expect(mockStatus).toHaveBeenCalledWith(503);
        expect(mockJson).toHaveBeenCalledWith({
            status: 'error',
            db: 'unavailable',
        });
    });

    it('deve retornar status 500 em caso de erro no processo', async () => {
        const errorMessage = 'Erro de conexão';
        mockKnexRaw.mockRejectedValueOnce(new Error(errorMessage));

        await checkSystemHealth(mockReq, mockRes);

        expect(mockStatus).toHaveBeenCalledWith(500);
        expect(mockJson).toHaveBeenCalledWith({
            status: 'error',
            message: 'Internal Server Error',
        });
    });
});
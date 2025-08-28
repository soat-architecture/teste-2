import request from 'supertest'
import express from 'express'
import {router} from '../../../../src/interfaces/http/routes'


jest.mock('../../../../src/interfaces/database/db', () => {
    const mockKnexRaw = jest.fn();

    return {
        knex: {
            raw: mockKnexRaw,
        },
        mockKnexRaw,
    };
});


const { mockKnexRaw } = jest.requireMock('../../../../src/interfaces/database/db');

describe("Health Route", () => {

    const app = express();
    app.use(express.json());
    app.use("/api", router);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should return system health status (200 OK)", async () => {
        mockKnexRaw.mockResolvedValueOnce([]);
        const res = await request(app).get("/api/health");

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("status", "ok");
    });

    it("should return system health status (500 Service Unavailable) if DB is down", async () => {
        const errorMessage = 'Erro de conexão';
        mockKnexRaw.mockRejectedValueOnce(new Error(errorMessage));
        const res = await request(app).get("/api/health");

        expect(res.status).toBe(500);
        expect(res.body).toHaveProperty("status", "error");
        expect(res.body).toHaveProperty("message", "Internal Server Error");
    });
});

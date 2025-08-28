import request from 'supertest';
import express from 'express';
import {ApiInternalError, BadRequestError} from '../../../../src/shared/errors/ApiError';
import {mockCreateVehicleService, mockListVehicleService, mockFindVehicleService, mockDeleteVehicleService, mockUpdateVehicleService} from "../../../mocks/mocksVehicle";


jest.mock('../../../../src/application/services/vehicle.service', () => {
    return {
        vehicleService: {
            create: mockCreateVehicleService,
            list: mockListVehicleService,
            find: mockFindVehicleService,
            delete: mockDeleteVehicleService,
            update: mockUpdateVehicleService,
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
import {Vehicle, VehicleDTO} from "../../../../src/domain/schemas/vehicle";

const app = express();
app.use(express.json());
app.use("/api", router);

describe('POST /vehicles', () => {
    let vehicleData: Vehicle = {
        licensePlate: 'HSD5927',
        brand: 'any_brand',
        model: 'any_model',
        ownerId: '15fcb5e5-374e-4e0b-9a03-c7411dee8760'
    };
    let vehicleDTOData: VehicleDTO = {
        id: 'uuid-1234',
        licensePlate: 'HSD5927',
        brand: 'any_brand',
        model: 'any_model',
        ownerId: '15fcb5e5-374e-4e0b-9a03-c7411dee8760'
    };
    const token = 'fake-jwt-token'

    beforeEach(async () => {
        jest.clearAllMocks();
    });


    it('Should be return status 201 for success save vehicle', async () => {
        mockCreateVehicleService.mockResolvedValueOnce(vehicleDTOData);

        const response = await request(app)
            .post('/api/vehicles')
            .set('Authorization', `Bearer ${token}`)
            .send(vehicleData);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(vehicleDTOData);
        expect(mockCreateVehicleService).toHaveBeenCalledWith(vehicleData);
    });

    it('Should be return status 400 for invalid data', async () => {
        let vehicleWithIncompletePlate = { ...vehicleData };
        vehicleWithIncompletePlate.licensePlate = 'sa31';
        const errorDetails = [
            { field: 'licensePlate', message: 'licensePlate formato invalido' },
        ];
        mockCreateVehicleService.mockRejectedValueOnce(
            new BadRequestError('A validação dos dados falhou.', errorDetails)
        );

        const response = await request(app)
            .post('/api/vehicles')
            .set('Authorization', `Bearer ${token}`)
            .send(vehicleWithIncompletePlate);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            message: 'A validação dos dados falhou.',
            details: errorDetails,
        });
    });

    it('Should be return status 500 for unexpected errors', async () => {
        mockCreateVehicleService.mockRejectedValueOnce(new ApiInternalError('Erro inesperado do DB'));

        const response = await request(app)
            .post('/api/vehicles')
            .set('Authorization', `Bearer ${token}`)
            .send(vehicleData);

        expect(response.status).toBe(500);
        expect(response.body).toEqual({
            message: 'Falha na API Error: A validação dos dados falhou.',
        });
    });

    it('Should be return status 403 any token', async () => {
        // mockCreateVehicle.mockRejectedValueOnce(new Error('Erro inesperado do DB'));

        const response = await request(app)
            .post('/api/vehicles')
            .send({ name: 'John Doe', document: '12345678909' });

        expect(response.status).toBe(403);
        expect(response.body).toEqual({
            message: 'Acesso proibido',
        });
    });

    it('Should be return list of vehicles', async () => {
        mockListVehicleService.mockResolvedValue([vehicleDTOData]);

        // const resCreate = await request(app)
        //     .post('/api/vehicles')
        //     .set('Authorization', `Bearer ${token}`)
        //     .send(vehicleData);
        //
        //
        // expect(resCreate.status).toBe(201);
        //
        // // mockSelect.mockResolvedValue([vehicleDTOData])
        // knex.mockReturnValueOnce({
        //     select: jest.fn().mockResolvedValue([{
        //         vehicleDTOData
        //     }]),
        // });

        const response = await request(app)
            .get('/api/vehicles')
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toEqual([vehicleDTOData]);
        expect(mockListVehicleService).toHaveBeenCalled();
    });

    it('Should be return a find vehicle when send id', async () => {
        mockFindVehicleService.mockResolvedValueOnce(vehicleDTOData);

        const response = await request(app)
            .get(`/api/vehicles/${vehicleDTOData.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toEqual(vehicleDTOData);
    });

    it('Should be delete a find vehicle when send id', async () => {
        mockDeleteVehicleService.mockResolvedValueOnce({});

        const response = await request(app)
            .delete(`/api/vehicles/${vehicleDTOData.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(201);
        expect(response.body).toEqual({});
    });

    it('Should be updated a vehicle when receive data to update', async () => {
        const vehicleUpdate = {...vehicleData }
        vehicleUpdate.brand = 'updated brand';
        const vehicleDTOUpdated = {...vehicleDTOData }
        vehicleDTOUpdated.brand = vehicleUpdate.brand;
        mockUpdateVehicleService.mockResolvedValueOnce(vehicleDTOUpdated);

        const response = await request(app)
            .put(`/api/vehicles/${vehicleDTOData.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send(vehicleUpdate)

        expect(response.status).toBe(200);
        expect(response.body).toEqual(vehicleDTOUpdated);
    });
});
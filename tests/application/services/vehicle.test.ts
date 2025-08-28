import {Vehicle} from "../../../src/domain/schemas/vehicle";
import bcrypt from "bcrypt";
import {mockListVehicleRepository, mockDeleteVehicleRepository, mockFindVehicleRepository, mockCreateVehicleRepository, mockUpdateVehicleRepository} from '../../mocks/mocksVehicle'
import { mockFindUserRepository } from '../../mocks/mocksUsers'

jest.mock('../../../src/interfaces/database/repositories/vehicle.repository', () => {
    return {
        vehicleRepository: {
            create: mockCreateVehicleRepository,
            list: mockListVehicleRepository,
            find: mockFindVehicleRepository,
            delete: mockDeleteVehicleRepository,
            update: mockUpdateVehicleRepository,
        }
    }
})

jest.mock('../../../src/interfaces/database/repositories/user.repository', () => {
    return {
        userRepository: {
            find: mockFindUserRepository,
        }
    }
})
import {vehicleService} from "../../../src/application/services/vehicle.service";

describe('vehicleService', () => {
    let vehicleData: Vehicle = {
        licensePlate: 'any_plate',
        brand: 'any_brand',
        model: 'any_model',
        ownerId: 'any_client_id'
    };
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should be create a vehicle', async () => {
        const createdVehicle = { id: 'uuid-123', ...vehicleData };
        const clientOwner = {id: vehicleData.ownerId, document: '11122233344', name: 'owner_name'}
        createdVehicle.licensePlate = await bcrypt.hash(vehicleData.licensePlate, 10)
        mockCreateVehicleRepository.mockResolvedValueOnce(createdVehicle);
        mockFindUserRepository.mockResolvedValue(clientOwner);

        const result = await vehicleService.create(vehicleData);

        expect(mockCreateVehicleRepository).toHaveBeenCalledWith(vehicleData);
        expect(result).toEqual(createdVehicle);
    });

    it('Should be return a list of vehicles', async () => {
        mockListVehicleRepository.mockResolvedValueOnce([]);
        const result = await vehicleService.list();
        expect(mockListVehicleRepository).toHaveBeenCalled();
        expect(result).toEqual([]);
    })

    it('Should be return a vehicle find by id', async () => {
        const dataFind = { id: 'uuid-123', ...vehicleData};
        mockFindVehicleRepository.mockResolvedValueOnce(dataFind);
        const result = await vehicleService.find('uuid-123');
        expect(mockFindVehicleRepository).toHaveBeenCalled();
        expect(result).toEqual(dataFind);
    })

    it('Should be delete a vehicle with receive the id', async () => {
        const dataFind = { id: 'uuid-123', ...vehicleData};
        mockFindVehicleRepository.mockResolvedValueOnce(dataFind);
        mockDeleteVehicleRepository.mockResolvedValueOnce({});

        const result = await vehicleService.find('uuid-123');
        await vehicleService.delete(result.id as string);

        expect(mockDeleteVehicleRepository).toHaveBeenCalled();
    })

    it('Should be update a vehicle with receive the id', async () => {
        const dataUpdate: Vehicle = {
            licensePlate: vehicleData.licensePlate,
            brand: vehicleData.brand,
            model: vehicleData.model,
            ownerId: vehicleData.ownerId,
        };
        const dataUpdated = { id: 'uuid-123', ...dataUpdate};

        mockUpdateVehicleRepository.mockResolvedValueOnce(dataUpdated);

        const result = await vehicleService.update(dataUpdated);


        expect(mockUpdateVehicleRepository).toHaveBeenCalled();
        expect(result).toEqual(dataUpdated);
    })
});
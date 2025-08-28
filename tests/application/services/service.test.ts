import {mockCreateServiceRepository, mockListServiceRepository, mockFindServiceRepository, mockDeleteServiceRepository, mockUpdateServiceRepository} from "../../mocks/mocksServices";

jest.mock('../../../src/interfaces/database/repositories/service.repository', () => {
    return {
        serviceRepository: {
            create: mockCreateServiceRepository,
            list: mockListServiceRepository,
            find: mockFindServiceRepository,
            delete: mockDeleteServiceRepository,
            update: mockUpdateServiceRepository,
        },
    }
});

import { serviceService } from '../../../src/application/services/service.service'
import {CreateServiceInput, Service, UpdateServiceInput} from "../../../src/domain/schemas/services";
import {v4 as uuidv4} from "uuid";


describe('serviceService', () => {
    const validServiceCreated: CreateServiceInput = {
        name: 'Troca de oleo',
        value: 300.40,
        description: 'teste description for parse',
    };
    const serviceReturn: Service = {
        id: uuidv4(),
        name: 'Troca de oleo',
        value: 300.40,
        description: 'teste description for parse',
        created_at: new Date(),
        updated_at: new Date()
    };
    const updateService: UpdateServiceInput = {
        name: 'Troca de oleo',
        value: 300.40,
        description: 'teste description for parse updated',
    };
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should be create a client', async () => {
        const createdService = { id: uuidv4(), ...validServiceCreated };
        mockCreateServiceRepository.mockResolvedValueOnce(serviceReturn);

        const result = await serviceService.create(createdService);

        expect(mockCreateServiceRepository).toHaveBeenCalledWith(createdService);
        expect(result).toEqual(serviceReturn);
    });

    it('Should be return a list of clients', async () => {
        mockListServiceRepository.mockResolvedValueOnce([]);
        const result = await serviceService.list();
        expect(mockListServiceRepository).toHaveBeenCalled();
        expect(result).toEqual([]);
    })

    it('Should be return a client find by id', async () => {
        const serviceFind = { id: 'uuid-123', ...validServiceCreated};
        mockFindServiceRepository.mockResolvedValueOnce(serviceFind);
        const result = await serviceService.find('uuid-123');
        expect(mockFindServiceRepository).toHaveBeenCalled();
        expect(result).toEqual(serviceFind);
    })

    it('Should be delete a client with receive the id', async () => {
        const serviceFind = { id: 'uuid-123', ...validServiceCreated};
        mockFindServiceRepository.mockResolvedValueOnce(serviceFind);
        mockDeleteServiceRepository.mockResolvedValueOnce({});

        const result = await serviceService.find('uuid-123');
        await serviceService.delete(result.id as string);

        expect(mockDeleteServiceRepository).toHaveBeenCalled();
    })

    it('Should be update a client with receive the id', async () => {
        const serviceUpdated = { id: 'uuid-123', ...updateService};

        mockFindServiceRepository.mockResolvedValueOnce(serviceReturn);
        mockUpdateServiceRepository.mockResolvedValueOnce(serviceUpdated);

        const result = await serviceService.update(serviceReturn.id, updateService);

        expect(mockUpdateServiceRepository).toHaveBeenCalledWith(serviceReturn.id, updateService);
        expect(result).toEqual(serviceUpdated);
    })
});
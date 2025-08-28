import { serviceRepository } from '../../../../src/interfaces/database/repositories/service.repository'
import {CreateServiceInput} from "../../../../src/domain/schemas/services";
import {v4 as uuidv4} from "uuid";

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
        mockReturning,
        mockInsert,
    };
});

const { mockReturning, mockInsert, knex } = jest.requireMock('../../../../src/interfaces/database/db');

describe('serviceRepository', () => {

    const validData: CreateServiceInput = {
        name: 'Troca de oleo',
        value: 300.40,
        description: 'teste description for parse',
    };

    beforeEach(()=> {
        jest.clearAllMocks()
    })

    it('creates service', async () => {
        const mockResult = [{ id: uuidv4(), ...validData }];
        mockReturning.mockResolvedValueOnce(mockResult);

        const result = await serviceRepository.create(validData);

        expect(knex).toHaveBeenCalledWith('services');
        expect(mockInsert).toHaveBeenCalledWith(validData);
        expect(result).toEqual(mockResult[0]);
    })

})
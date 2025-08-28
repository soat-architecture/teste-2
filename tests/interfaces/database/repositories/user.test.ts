import { userRepository } from '../../../../src/interfaces/database/repositories/user.repository'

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

describe('userRepository', () => {
    const userData = {
        name: 'Same name',
        document: '11100022244',
        password: '12345678',
        role_id: '15fcb5e5-374e-4e0b-9a03-c7411dee8760',
    }

    beforeEach(()=> {
        jest.clearAllMocks()
    })

    it('creates user', async () => {
        const mockResult = [{ id: 'uuid-123', ...userData }];
        mockReturning.mockResolvedValueOnce(mockResult);

        const result = await userRepository.create(userData);

        expect(knex).toHaveBeenCalledWith('users');
        expect(mockInsert).toHaveBeenCalledWith(userData);
        expect(result).toEqual(mockResult[0]);
    })

})
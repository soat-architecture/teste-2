import {mockCreateUserRepository, mockListUserRepository, mockFindUserRepository, mockDeleteUserRepository, mockUpdateUserRepository} from "../../mocks/mocksUsers";

jest.mock('../../../src/interfaces/database/repositories/user.repository', () => {
    return {
        userRepository: {
            create: mockCreateUserRepository,
            list: mockListUserRepository,
            find: mockFindUserRepository,
            delete: mockDeleteUserRepository,
            update: mockUpdateUserRepository,
        },
    }
});

import { userService } from '../../../src/application/services/user.service'


describe('userService', () => {
    let userData = {
        name: 'John Doe',
        document: '11100022244',
        password: '12345678',
        role_id: '15fcb5e5-374e-4e0b-9a03-c7411dee8760',
    };
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should be create a client', async () => {
        const createdUser = { id: 'uuid-123', ...userData };
        mockCreateUserRepository.mockResolvedValueOnce(createdUser);

        const result = await userService.create(userData);

        expect(mockCreateUserRepository).toHaveBeenCalledWith(userData);
        expect(result).toEqual(createdUser);
    });

    it('Should be return a list of clients', async () => {
        mockListUserRepository.mockResolvedValueOnce([]);
        const result = await userService.list();
        expect(mockListUserRepository).toHaveBeenCalled();
        expect(result).toEqual([]);
    })

    it('Should be return a client find by id', async () => {
        const userFind = { id: 'uuid-123', ...userData};
        mockFindUserRepository.mockResolvedValueOnce(userFind);
        const result = await userService.find('uuid-123');
        expect(mockFindUserRepository).toHaveBeenCalled();
        expect(result).toEqual(userFind);
    })

    it('Should be delete a client with receive the id', async () => {
        const userFind = { id: 'uuid-123', ...userData};
        mockFindUserRepository.mockResolvedValueOnce(userFind);
        mockDeleteUserRepository.mockResolvedValueOnce({});

        const result = await userService.find('uuid-123');
        await userService.delete(result.id as string);

        expect(mockDeleteUserRepository).toHaveBeenCalled();
    })

    it('Should be update a client with receive the id', async () => {
        const userUpdate = {name: 'Updated John Doe', document: userData.document, password: userData.password, role_id: userData.role_id};
        const userUpdated = { id: 'uuid-123', ...userUpdate};

        mockFindUserRepository.mockResolvedValueOnce(userUpdated);
        mockUpdateUserRepository.mockResolvedValueOnce(userUpdated);

        const result = await userService.update(userUpdated.id, userUpdated);

        expect(mockUpdateUserRepository).toHaveBeenCalled();
        expect(result).toEqual(userUpdated);
    })
});
import bcrypt from 'bcrypt'
import {User, UserDTO, userDTOSchema, userSchema} from '../../domain/schemas/user'
import {userRepository} from '../../interfaces/database/repositories/user.repository'
import {BadRequestError} from "../../shared/errors/ApiError";

export const userService = {
    async create(user: User): Promise<UserDTO> {
        user.password = await bcrypt.hash(user.password, 10)
        user.document = await bcrypt.hash(user.document, 10)
        return await userRepository.create(user);
    },

    async list(): Promise<UserDTO[]> {
        return await userRepository.list();
    },

    async find(id: string): Promise<UserDTO> {
        return await userRepository.find(id);
    },

    async delete(id: string): Promise<void> {
        const userDeleted = await userRepository.delete(id);

        if (userDeleted === -1) { throw new Error('User not found')}
    },

    async update(id: string, user: User): Promise<UserDTO> {
        const userFind = await userRepository.find(id);
        if (!userFind) {
            throw new BadRequestError('User not found')
        }
        const password = await bcrypt.compare(user.password, userFind.password) ? userFind.password : await bcrypt.hash(user.password, 10)

        const userUpdate: User = {document: userFind.document, name: user.name, password: password, role_id: user.role_id}
        // const validateUser = userSchema.parse(userUpdate)

        return await userRepository.update(id, userUpdate);
    }
}
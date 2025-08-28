import bcrypt from 'bcrypt'
import {User, UserDTO, userDTOSchema, userSchema} from '../../domain/schemas/user'
import {userRepository} from '../../interfaces/database/repositories/user.repository'
import {BadRequestError} from "../../shared/errors/ApiError";
import { CreatePartInput, Part, UpdatePartInput} from "../../domain/schemas/parts";
import {partRepository} from "../../interfaces/database/repositories/part.repository";

export const partService = {
    async create(part: CreatePartInput): Promise<Part> {
        return await partRepository.create(part);
    },

    async list(): Promise<Part[]> {
        return await partRepository.list();
    },

    async find(id: string): Promise<Part> {
        return await partRepository.find(id);
    },

    async delete(id: string): Promise<void> {
        const dataDeleted = await partRepository.delete(id);

        if (dataDeleted === -1) { throw new Error('Service not found')}
    },

    async update(id: string, dataUpdate: UpdatePartInput): Promise<Part> {
        const dataFind = await partRepository.find(id);
        if (!dataFind) {
            throw new BadRequestError('Service not found')
        }

        return await partRepository.update(dataFind.id, dataUpdate);
    }
}
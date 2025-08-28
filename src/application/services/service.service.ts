import bcrypt from 'bcrypt'
import {User, UserDTO, userDTOSchema, userSchema} from '../../domain/schemas/user'
import {userRepository} from '../../interfaces/database/repositories/user.repository'
import {BadRequestError} from "../../shared/errors/ApiError";
import {CreateServiceInput, Service, UpdateServiceInput} from "../../domain/schemas/services";
import {serviceRepository} from "../../interfaces/database/repositories/service.repository";

export const serviceService = {
    async create(service: CreateServiceInput): Promise<Service> {
        return await serviceRepository.create(service);
    },

    async list(): Promise<Service[]> {
        return await serviceRepository.list();
    },

    async find(id: string): Promise<Service> {
        return await serviceRepository.find(id);
    },

    async delete(id: string): Promise<void> {
        const dataDeleted = await serviceRepository.delete(id);

        if (dataDeleted === -1) { throw new Error('Service not found')}
    },

    async update(id: string, service: UpdateServiceInput): Promise<Service> {
        const dataFind = await serviceRepository.find(id);
        if (!dataFind) {
            throw new BadRequestError('Service not found')
        }

        const dataUpdate: UpdateServiceInput = {name: service.name, description: service.description, value: service.value}
        // const validateUser = userSchema.parse(userUpdate)

        return await serviceRepository.update(id, dataUpdate);
    }
}
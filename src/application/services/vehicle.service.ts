import bcrypt from 'bcrypt'
import {Vehicle, VehicleDTO} from "../../domain/schemas/vehicle";
import {vehicleRepository} from "../../interfaces/database/repositories/vehicle.repository";
import {userRepository} from "../../interfaces/database/repositories/user.repository";
import {BadRequestError} from "../../shared/errors/ApiError";

export const vehicleService = {
    async create(vehicle: Vehicle): Promise<VehicleDTO> {
        const ownerVehicle = await userRepository.find(vehicle.ownerId)
        if (!ownerVehicle) {
            throw new BadRequestError('Client not found')
        }
        vehicle.licensePlate = await bcrypt.hash(vehicle.licensePlate, 10)
        return await vehicleRepository.create(vehicle);
    },

    async list(): Promise<VehicleDTO[]> {
        return await vehicleRepository.list();
    },

    async find(id: string): Promise<VehicleDTO> {
        return await vehicleRepository.find(id);
    },

    async delete(id: string): Promise<void> {
        const clientDelete = await vehicleRepository.delete(id);

        if (clientDelete === -1) { throw new Error('Client not found')}
    },

    async update(vehicle: VehicleDTO): Promise<VehicleDTO> {
        return await vehicleRepository.update(vehicle);
    }
}
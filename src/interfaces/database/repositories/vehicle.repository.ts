import {knex} from '../db'
import {Vehicle, VehicleDTO} from "../../../domain/schemas/vehicle";

export const vehicleRepository = {
    async create(vehicle: Vehicle): Promise<VehicleDTO> {
        const [newVehicle] = await knex('vehicles').insert(vehicle).returning("*");
        return newVehicle;
    },
    async list(): Promise<VehicleDTO[]> {
        return knex('vehicles').select();
    },
    async find(id: string): Promise<VehicleDTO> {
        return knex('vehicles').where('id', id).first();
    },
    async delete(id: string): Promise<number> {
        return knex('vehicles').where('id', id).delete();
    },
    async update(vehicle: VehicleDTO): Promise<VehicleDTO> {
        return await knex('vehicles').where('id', vehicle.id).update(vehicle);
    }
}
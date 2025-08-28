import { z } from 'zod';
import {createSchema} from "zod-openapi";

const plateRegex = /^([A-Z]{3}[0-9]{4}|[A-Z]{3}[0-9][A-Z][0-9]{2})$/

export const vehicleSchema = z.object({
    brand: z.string().min(2).describe("Marca do veículo"),
    model: z.string().min(2).describe("Modelo do veículo"),
    licensePlate: z.string()
        .max(7)
        .regex(plateRegex, { message: "licensePlate formato invalido" })
        .describe("Placa do veículo no formato antigo ou Mercosul"),
    ownerId: z.string().uuid().describe("ID do proprietário do veículo"),
});

export const vehicleDTOSchema = z.object({
    id: z.string().uuid().optional().describe("ID do veículo"),
    brand: z.string().min(2).describe("Marca do veículo"),
    model: z.string().min(2).describe("Modelo do veículo"),
    licensePlate: z.string()
        .max(7)
        .regex(plateRegex, { message: "licensePlate formato invalido" })
        .describe("Placa do veículo no formato antigo ou Mercosul"),
    ownerId: z.string().uuid().describe("ID do proprietário do veículo"),
});

export type Vehicle = z.infer<typeof vehicleSchema>;
export type VehicleDTO = z.infer<typeof vehicleDTOSchema>;


export const vehicleSchemaSwagger = createSchema(vehicleSchema);
export const vehicleResponseSchemaSwagger = createSchema(vehicleDTOSchema);
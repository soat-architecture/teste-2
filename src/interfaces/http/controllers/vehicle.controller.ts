import {type Request, type Response, Router} from 'express'
import {ApiInternalError, ApiError, BadRequestError} from "../../../shared/errors/ApiError";
import {ZodError} from "zod";
import {VehicleDTO, vehicleSchema} from "../../../domain/schemas/vehicle";
import {vehicleService} from "../../../application/services/vehicle.service";


export async function listVehicle(req: Request, res: Response) {
    try {
        const listVehicles: VehicleDTO[] = await vehicleService.list()
        return res.status(200).json(listVehicles);
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}

export async function createVehicle(req: Request, res: Response) {
    try {
        const validVehicle = vehicleSchema.parse(req.body)
        const vehicle = await vehicleService.create(validVehicle);
        return res.status(200).json(vehicle);
    } catch (error) {
        if (error instanceof ZodError) {
            const details = error.issues.map(issue => ({
                field: issue.path.join('.'),
                message: issue.message
            }));
            const badrequestError = new BadRequestError('A validação dos dados falhou.', details);
            return res.status(badrequestError.statusCode).json({
                message: badrequestError.message,
                details: badrequestError.details,
            });
        }

        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message + " " + error,
        });
    }
}

export async function findVehicle(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const findVehicle: VehicleDTO = await vehicleService.find(id)
        return res.status(200).json(findVehicle);
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}

export async function deleteVehicle(req: Request, res: Response) {
    try {
        const { id } = req.params;
        await vehicleService.delete(id)
        return res.status(201).send();
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}


export async function updateVehicle(req: Request, res: Response) {
    try {
        const validVehicle = vehicleSchema.parse(req.body)
        const vehicle = await vehicleService.update(validVehicle);
        return res.status(200).json(vehicle);
    } catch (error) {
        if (error instanceof ZodError) {
            const details = error.issues.map(issue => ({
                field: issue.path.join('.'),
                message: issue.message
            }));
            const badrequestError = new BadRequestError('A validação dos dados falhou.', details);
            return res.status(badrequestError.statusCode).json({
                message: badrequestError.message,
                details: badrequestError.details,
            });
        }

        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}


import {type Request, type Response, Router} from 'express'
import { userService } from '../../../application/services/user.service'
import {ApiInternalError, ApiError, BadRequestError} from "../../../shared/errors/ApiError";
import {UserDTO, userSchema} from "../../../domain/schemas/user";
import {ZodError} from "zod";
import {createServiceSchema, updateServiceSchema} from "../../../domain/schemas/services";
import {serviceService} from "../../../application/services/service.service";


export async function listService(req: Request, res: Response) {
    try {
        const listService = await serviceService.list()
        return res.status(200).json(listService);
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}

export async function createService(req: Request, res: Response) {
    try {
        const validService = createServiceSchema.parse(req.body)
        const service = await serviceService.create(validService);
        return res.status(201).json(service);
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

export async function findService(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const findService = await serviceService.find(id)
        return res.status(200).json(findService);
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}

export async function deleteService(req: Request, res: Response) {
    try {
        const { id } = req.params;
        await serviceService.delete(id)
        return res.status(201).send();
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}


export async function updateService(req: Request, res: Response) {
    try {
        const validService = updateServiceSchema.parse(req.body)
        const id = req.params.id;
        const service = await serviceService.update(id, validService);
        return res.status(201).json(service);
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


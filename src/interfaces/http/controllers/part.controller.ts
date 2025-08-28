import {type Request, type Response, Router} from 'express'
import {ApiInternalError, ApiError, BadRequestError} from "../../../shared/errors/ApiError";

import {ZodError} from "zod";
import {createPartSchema, updatePartSchema} from "../../../domain/schemas/parts";
import {partService} from "../../../application/services/part.service";


export async function listPart(req: Request, res: Response) {
    try {
        const listPart = await partService.list()
        return res.status(200).json(listPart);
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}

export async function createPart(req: Request, res: Response) {
    try {
        const validPart = createPartSchema.parse(req.body)
        const service = await partService.create(validPart);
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

export async function findPart(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const findPart = await partService.find(id)
        return res.status(200).json(findPart);
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}

export async function deletePart(req: Request, res: Response) {
    try {
        const { id } = req.params;
        await partService.delete(id)
        return res.status(201).send();
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}


export async function updatePart(req: Request, res: Response) {
    try {
        const validPart = updatePartSchema.parse(req.body)
        const id = req.params.id;
        const service = await partService.update(id, validPart);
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


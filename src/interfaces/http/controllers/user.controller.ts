import {type Request, type Response, Router} from 'express'
import { userService } from '../../../application/services/user.service'
import {ApiInternalError, ApiError, BadRequestError} from "../../../shared/errors/ApiError";
import {UserDTO, userSchema} from "../../../domain/schemas/user";
import {ZodError} from "zod";


export async function listUsers(req: Request, res: Response) {
    try {
        const listUsers: UserDTO[] = await userService.list()
        return res.status(200).json(listUsers);
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}

export async function createUser(req: Request, res: Response) {
    try {
        const validUser = userSchema.parse(req.body)
        const user = await userService.create(validUser);
        return res.status(201).json(user);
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

export async function findUser(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const findUser: UserDTO = await userService.find(id)
        return res.status(200).json(findUser);
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}

export async function deleteUser(req: Request, res: Response) {
    try {
        const { id } = req.params;
        await userService.delete(id)
        return res.status(201).send();
    } catch (error) {
        const internalError = new ApiInternalError();
        return res.status(internalError.statusCode).json({
            message: internalError.message
        });
    }
}


export async function updateUser(req: Request, res: Response) {
    try {
        const validUser = userSchema.parse(req.body)
        const id = req.params.id;
        const user = await userService.update(id, validUser);
        return res.status(201).json(user);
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


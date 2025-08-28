import { Request, Response } from 'express'
import { serviceOrderService } from '../../../application/services/serviceOrder.service'
import { ApiError } from '../../../shared/errors/ApiError'
import {serviceOrderServiceService} from "../../../application/services/serviceOrderService.service";

export const serviceOrderController = {

    async create(req: Request, res: Response) {
        try {
            const { clientId, vehicleId,  } = req.body

            if (!clientId || !vehicleId) {
                throw new ApiError('Client ID e Vehicle ID são obrigatórios', 400)
            }

            const os = await serviceOrderService.criarOS(req.body)

            res.status(201).json(os)
        } catch (error) {
            if (error instanceof ApiError) {
                return res.status(error.statusCode).json({ message: error.message })
            }
            res.status(500).json({ message: 'Erro interno ao criar OS' })
        }
    },

    async list(req: Request, res: Response) {
        try {
            const oss = await serviceOrderService.listarOS()
            res.json(oss)
        } catch {
            res.status(500).json({ message: 'Erro ao listar OS' })
        }
    },

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params
            const os = await serviceOrderService.findById(id)

            if (!os) {
                throw new ApiError('OS não encontrada', 404)
            }

            res.json(os)
        } catch (error) {
            if (error instanceof ApiError) {
                return res.status(error.statusCode).json({ message: error.message })
            }
            res.status(500).json({ message: 'Erro interno ao buscar OS' })
        }
    },

    async addServicesOnBudget(req: Request, res: Response) {
        try {

            const { id } = req.params
            const { servicesId } = req.body

            const services = await serviceOrderServiceService.create(id, servicesId)

            if (!services) {
                throw new ApiError('Serviços não adicionados', 404)
            }

            res.json(services)
        } catch (error) {
            if (error instanceof ApiError) {
                return res.status(error.statusCode).json({ message: error.message })
            }
            res.status(500).json({ message: 'Erro interno ao buscar OS' })
        }
    },

    async addPartsOnBudget(req: Request, res: Response) {
        try {

            const { id } = req.params
            const { parts } = req.body

            const partsCreated = await serviceOrderServiceService.create(id, parts)

            if (!partsCreated) {
                throw new ApiError('Serviços não adicionados', 404)
            }

            res.json(partsCreated)
        } catch (error) {
            if (error instanceof ApiError) {
                return res.status(error.statusCode).json({ message: error.message })
            }
            res.status(500).json({ message: 'Erro interno ao buscar OS' })
        }
    }
}

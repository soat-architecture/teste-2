import { Router } from "express";
import { createVehicle, deleteVehicle, findVehicle, listVehicle, updateVehicle } from '../controllers/vehicle.controller'

export function VehicleRoutes(): Router {
    const router = Router()

    /**
     * @openapi
     * /vehicles:
     *   get:
     *     summary: Lista todos os veículos
     *     tags:
     *       - Vehicles
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Lista de veículos
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/VehicleResponse'
     *       403:
     *         description: Não autorizado
     */
    router.get('/', listVehicle)

    /**
     * @openapi
     * /vehicles:
     *   post:
     *     summary: Cria um novo veículo
     *     tags:
     *       - Vehicles
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/VehicleCreate'
     *     responses:
     *       201:
     *         description: Veículo criado com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/VehicleResponse'
     *       400:
     *         description: Dados inválidos
     *       403:
     *         description: Não autorizado
     */
    router.post('/', createVehicle)

    /**
     * @openapi
     * /vehicles/{id}:
     *   get:
     *     summary: Busca veículo por ID
     *     tags:
     *       - Vehicles
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         description: ID do veículo
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       200:
     *         description: Veículo encontrado
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/VehicleResponse'
     *       404:
     *         description: Veículo não encontrado
     *       403:
     *         description: Não autorizado
     */
    router.get('/:id', findVehicle)

    /**
     * @openapi
     * /vehicles/{id}:
     *   delete:
     *     summary: Deleta um veículo
     *     tags:
     *       - Vehicles
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         description: ID do veículo a ser deletado
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       200:
     *         description: Veículo deletado com sucesso
     *       404:
     *         description: Veículo não encontrado
     *       403:
     *         description: Não autorizado
     */
    router.delete('/:id', deleteVehicle)

    /**
     * @openapi
     * /vehicles/{id}:
     *   put:
     *     summary: Atualiza um veículo existente
     *     tags:
     *       - Vehicles
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/VehicleCreate'
     *     responses:
     *       200:
     *         description: Veículo atualizado com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/VehicleResponse'
     *       400:
     *         description: Dados inválidos
     *       403:
     *         description: Não autorizado
     *       404:
     *         description: Veículo não encontrado
     */
    router.put('/:id', updateVehicle)

    return router
}

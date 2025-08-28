import { Router } from 'express'
import { serviceOrderController } from '../controllers/serviceOrder.controller'

export function ServiceOrdersRoutes(): Router {
    const router = Router()

    /**
     * @openapi
     * /service-orders:
     *   get:
     *     summary: Lista todas as Ordens de Serviço
     *     tags:
     *       - Service Orders
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Lista de OS
     *       403:
     *         description: Não autorizado
     */
    router.get('/', serviceOrderController.list)

    /**
     * @openapi
     * /service-orders:
     *   post:
     *     summary: Cria uma nova Ordem de Serviço
     *     tags:
     *       - Service Orders
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ServiceOrderCreate'
     *     responses:
     *       201:
     *         description: OS criada com sucesso
     *       400:
     *         description: Dados inválidos
     */
    router.post('/', serviceOrderController.create)

    /**
     * @openapi
     * /service-orders/{id}:
     *   get:
     *     summary: Busca uma OS por ID
     *     tags:
     *       - Service Orders
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       200:
     *         description: OS encontrada
     *       404:
     *         description: OS não encontrada
     */
    router.get('/:id', serviceOrderController.getById)

    /**
     * @openapi
     * /service-orders/{id}/services:
     *   post:
     *     summary: Adiciona serviços ao orçamento da OS
     *     tags:
     *       - Service Orders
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
     *             type: object
     *             properties:
     *               servicesId:
     *                 type: array
     *                 items:
     *                   type: string
     *     responses:
     *       200:
     *         description: Serviços adicionados
     *       404:
     *         description: OS não encontrada
     */
    router.post('/:id/services', serviceOrderController.addServicesOnBudget)

    /**
     * @openapi
     * /service-orders/{id}/parts:
     *   post:
     *     summary: Adiciona peças ao orçamento da OS
     *     tags:
     *       - Service Orders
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
     *             type: object
     *             properties:
     *               parts:
     *                 type: array
     *                 items:
     *                   type: object
     *                   properties:
     *                     id:
     *                       type: string
     *                     quantity:
     *                       type: number
     *     responses:
     *       200:
     *         description: Peças adicionadas
     *       404:
     *         description: OS não encontrada
     */
    router.post('/:id/parts', serviceOrderController.addPartsOnBudget)

    return router
}

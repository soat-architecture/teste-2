import {Router} from "express";
import { createService, deleteService, findService, listService, updateService } from '../controllers/service.controller'

export function ServicesRoutes(): Router {
    const router = Router()
    /**
     * @openapi
     * /services:
     *   get:
     *     summary: Lista todos os Serviços
     *     tags:
     *       - Services
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Lista de Serviços
     *       403:
     *         description: Não autorizado
     */
    router.get('/', listService)

    /**
     * @openapi
     * /services:
     *   post:
     *     summary: Cria um novo Serviço
     *     tags:
     *       - Services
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
     *             $ref: '#/components/schemas/ServiceCreate'
     *     responses:
     *       200:
     *         description: Retorna dados do serviço cadastrado
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/ServiceResponse'
     *       403:
     *         description: Não autorizado
     */
    router.post('/', createService)

    /**
     * @openapi
     * /services/{id}:
     *   get:
     *     summary: Busca serviço por ID
     *     tags:
     *       - Services
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         description: ID do serviço
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       200:
     *         description: serviço encontrado
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ServiceResponse'
     *       404:
     *         description: Serviço não encontrado
     *       403:
     *         description: Não autorizado
     */
    router.get('/:id', findService)

    /**
     * @openapi
     * /services/{id}:
     *   delete:
     *     summary: Deleta um serviço
     *     tags:
     *       - Services
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         description: ID do serviço a ser deletado
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       201:
     *         description: Serviço deletado com sucesso
     *       404:
     *         description: Serviço não encontrado
     *       403:
     *         description: Não autorizado
     */
    router.delete('/:id', deleteService)

    /**
     * @openapi
     * /services/{id}:
     *   put:
     *     summary: Atualiza um serviço existente
     *     tags:
     *       - Services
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
     *             $ref: '#/components/schemas/ServiceCreate'
     *     responses:
     *       200:
     *         description: Serviço atualizado com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ServiceResponse'
     *       400:
     *         description: Dados inválidos
     *       403:
     *         description: Não autorizado
     *       404:
     *         description: Serviço não encontrado
     */
    router.put('/:id', updateService)

    return router;
}


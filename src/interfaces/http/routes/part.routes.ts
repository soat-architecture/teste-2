import {Router} from "express";
import { createPart, deletePart, findPart, listPart, updatePart } from '../controllers/part.controller'

export function PartsRoutes(): Router {
    const router = Router()
    /**
     * @openapi
     * /parts:
     *   get:
     *     summary: Lista todos os Serviços
     *     tags:
     *       - Parts
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Lista de Serviços
     *       403:
     *         description: Não autorizado
     */
    router.get('/', listPart)

    /**
     * @openapi
     * /parts:
     *   post:
     *     summary: Cria um novo Serviço
     *     tags:
     *       - Parts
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
     *             $ref: '#/components/schemas/PartCreate'
     *     responses:
     *       200:
     *         description: Retorna dados da Peças cadastrada
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/PartResponse'
     *       403:
     *         description: Não autorizado
     */
    router.post('/', createPart)

    /**
     * @openapi
     * /parts/{id}:
     *   get:
     *     summary: Busca Peças por ID
     *     tags:
     *       - Parts
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         description: ID da Peça
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       200:
     *         description: Peça encontrada
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/PartResponse'
     *       404:
     *         description: Serviço não encontrado
     *       403:
     *         description: Não autorizado
     */
    router.get('/:id', findPart)

    /**
     * @openapi
     * /parts/{id}:
     *   delete:
     *     summary: Deleta um Peças
     *     tags:
     *       - Parts
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         description: ID do Peças a ser deletado
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       201:
     *         description: Peça deletada com sucesso
     *       404:
     *         description: Peça não encontrada
     *       403:
     *         description: Não autorizado
     */
    router.delete('/:id', deletePart)

    /**
     * @openapi
     * /parts/{id}:
     *   put:
     *     summary: Atualiza uma Peças existente
     *     tags:
     *       - Parts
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
     *             $ref: '#/components/schemas/PartCreate'
     *     responses:
     *       200:
     *         description: Peça atualizada com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/PartResponse'
     *       400:
     *         description: Dados inválidos
     *       403:
     *         description: Não autorizado
     *       404:
     *         description: Peça não encontrada
     */
    router.put('/:id', updatePart)

    return router;
}


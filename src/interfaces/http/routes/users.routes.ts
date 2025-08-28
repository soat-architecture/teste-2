import {Router} from "express";
import {createUser, deleteUser, findUser, listUsers, updateUser} from '../controllers/user.controller'

export function UsersRoutes(): Router {
    const router = Router()
    /**
     * @openapi
     * /users:
     *   get:
     *     summary: Lista todos os usuarios
     *     tags:
     *       - Users
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Lista de usuarios
     *       403:
     *         description: Não autorizado
     */
    router.get('/', listUsers)

    /**
     * @openapi
     * /users:
     *   post:
     *     summary: Cria um novo usuario
     *     tags:
     *       - Users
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
     *             $ref: '#/components/schemas/UserCreate'
     *     responses:
     *       200:
     *         description: Retorna dados do usuario cadastrado
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/UserResponse'
     *       403:
     *         description: Não autorizado
     */
    router.post('/', createUser)

    /**
     * @openapi
     * /users/{id}:
     *   get:
     *     summary: Busca usuario por ID
     *     tags:
     *       - Users
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         description: ID do usuario
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       200:
     *         description: usuario encontrado
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/UserResponse'
     *       404:
     *         description: Usuario não encontrado
     *       403:
     *         description: Não autorizado
     */
    router.get('/:id', findUser)

    /**
     * @openapi
     * /users/{id}:
     *   delete:
     *     summary: Deleta um usuario
     *     tags:
     *       - Users
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         description: ID do usuario a ser deletado
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *     responses:
     *       201:
     *         description: Usuario deletado com sucesso
     *       404:
     *         description: Usuario não encontrado
     *       403:
     *         description: Não autorizado
     */
    router.delete('/:id', deleteUser)

    /**
     * @openapi
     * /users/{id}:
     *   put:
     *     summary: Atualiza um usuario existente
     *     tags:
     *       - Users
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
     *             $ref: '#/components/schemas/UserCreate'
     *     responses:
     *       200:
     *         description: Usuario atualizado com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/UserResponse'
     *       400:
     *         description: Dados inválidos
     *       403:
     *         description: Não autorizado
     *       404:
     *         description: Usuario não encontrado
     */
    router.put('/:id', updateUser)

    return router;
}


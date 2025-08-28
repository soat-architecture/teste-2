import {Router} from 'express'
import { login } from '../controllers/auth'

export function AuthRoutes(): Router {
    const router = Router()

    /**
     * @openapi
     * /auth/:
     *   post:
     *     summary: Realiza login e retorna um token JWT
     *     tags:
     *       - Auth
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - document
     *               - password
     *             properties:
     *               document:
     *                 type: string
     *                 example: 11122233344
     *               password:
     *                 type: string
     *                 example: 12345678
     *     responses:
     *       200:
     *         description: Login realizado com sucesso
     *       401:
     *         description: Credenciais inválidas
     */
    router.post("/", login);

    return router;
}
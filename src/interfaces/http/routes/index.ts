import { Router } from "express";

import {authMiddleware} from "../../../shared/middlewares/authmiddleware";

import { healthRoutes } from "./health.routes";
import { UsersRoutes } from './users.routes'
import { VehicleRoutes } from "./vehicle.routes";
import { AuthRoutes } from './auth'
import { ServicesRoutes } from "./service.routes";
import { PartsRoutes } from './part.routes'

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec, swaggerOptions } from '../../../../swagger';

export const router = Router();

router.use("/auth", AuthRoutes());
router.use("/health", healthRoutes());

router.use("/users", authMiddleware, UsersRoutes());
router.use("/vehicles", authMiddleware, VehicleRoutes());
router.use("/services", authMiddleware, ServicesRoutes());
router.use("/parts", authMiddleware, PartsRoutes());

router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerOptions));

// @ts-ignore
swaggerSpec.components.securitySchemes!.bearerAuth.description = `
**Como autenticar:**
1. Faça login na rota \`/auth/login\`
2. Copie o token JWT retornado
3. Clique em "Authorize" e cole o token no formato: \`Bearer seu_token_aqui\`
`;
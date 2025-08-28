import {z} from 'zod'
import { createSchema } from 'zod-openapi'
import {decimalToNumber} from "../../shared/utils/helppers";

export const serviceOrderServiceSchema = z.object({
    id: z.string().uuid(),
    serviceOrderID: z.string().uuid(),
    serviceId: z.string().uuid(),
    price: decimalToNumber.describe('Preco unitario do produto (number)'),
    createdAt: z.date(),
    updatedAt: z.date()
})

export const createServiceOrderServiceSchema = z.object({
    serviceOrderID: z.string().uuid(),
    serviceId: z.string().uuid(),
    price: decimalToNumber.describe('Preco unitario do produto (number)'),
})

export type ServiceOrder = z.infer<typeof serviceOrderServiceSchema>
export type CreateServiceOrderInput = z.infer<typeof createServiceOrderServiceSchema>

export const serviceOrderSchemaSwagger = createSchema(serviceOrderServiceSchema)
export const createServiceOrderSchemaSwagger = createSchema(createServiceOrderServiceSchema)
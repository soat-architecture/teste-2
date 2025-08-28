import {z} from 'zod'
import { createSchema } from 'zod-openapi'

export const serviceOrderPartsSchema = z.object({
    id: z.string().uuid(),
    serviceOrderID: z.string().uuid(),
    partId: z.string().uuid(),
    quantity: z.number(),
    unityPrice: z.number(),
    total: z.number(),
    createdAt: z.date(),
    updatedAt: z.date()
})

export const createServiceOrderPartsSchema = z.object({
    serviceOrderID: z.string().uuid(),
    partId: z.string().uuid(),
    quantity: z.number(),
    unityPrice: z.number(),
    total: z.number(),
})

export type ServiceOrder = z.infer<typeof serviceOrderPartsSchema>
export type CreateServiceOrderInput = z.infer<typeof createServiceOrderPartsSchema>

export const serviceOrderSchemaSwagger = createSchema(serviceOrderPartsSchema)
export const createServiceOrderSchemaSwagger = createSchema(createServiceOrderPartsSchema)
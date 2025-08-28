import {z} from 'zod'
import { createSchema } from 'zod-openapi'
import {serviceOrderStatus} from "../enums/serviceOrderStatus";



export const serviceOrderSchema = z.object({
    id: z.string().uuid(),
    numberOS: z.string().max(20),
    clientId: z.string().uuid(),
    vehicleId: z.string().uuid(),
    serviceResponsible: z.string().uuid().optional(),
    status: z.enum(Object.values(serviceOrderStatus) as [string, ...string[]]),
    problemDescription: z.string(),
    diagnosis: z.string().optional(),
    budgetValue: z.number().optional(),
    openDate: z.date().optional(),
    conclusionDate: z.date().optional(),
    createdAt: z.date(),
    updatedAt: z.date()
})

export const createServiceOrderSchema = z.object({
    numberOS: z.string().max(20),
    clientId: z.string().uuid(),
    vehicleId: z.string().uuid(),
    serviceResponsible: z.string().uuid().optional(),
    status: z.enum(Object.values(serviceOrderStatus) as [string, ...string[]]),
    problemDescription: z.string(),
    diagnosis: z.string().optional(),
    budgetValue: z.number().optional(),
    openDate: z.date().optional(),
    conclusionDate: z.date().optional(),
})

export type ServiceOrder = z.infer<typeof serviceOrderSchema>
export type CreateServiceOrderInput = z.infer<typeof createServiceOrderSchema>

export const serviceOrderSchemaSwagger = createSchema(serviceOrderSchema)
export const createServiceOrderSchemaSwagger = createSchema(createServiceOrderSchema)
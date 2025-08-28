import {z} from 'zod'
import { createSchema } from 'zod-openapi'
import { decimalToNumber, toDate } from '../../shared/utils/helppers'

export const serviceSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(3, { message: "Nome deve ter no mínimo 3 caracteres" }).max(255),
    description: z.string().nullable().optional(),
    value: decimalToNumber.describe('valor do serviço (number)'),
    created_at: toDate.optional(),
    updated_at: toDate.optional(),
})

export const createServiceSchema = z.object({
    name: z.string().min(3, { message: "Nome deve ter no mínimo 3 caracteres" }).max(255),
    description: z.string().optional().nullable(),
    value: decimalToNumber,
})

export const updateServiceSchema = z.object({
    name: z.string().min(3, { message: "Nome deve ter no mínimo 3 caracteres" }).max(255).optional(),
    description: z.string().optional().nullable(),
    value: decimalToNumber.optional(),
})

export type Service = z.infer<typeof serviceSchema>
export type CreateServiceInput = z.infer<typeof createServiceSchema>
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>

export const serviceSchemaSwagger = createSchema(serviceSchema)
export const createServiceSchemaSwagger = createSchema(createServiceSchema)
export const updateServiceSchemaSwagger = createSchema(updateServiceSchema)
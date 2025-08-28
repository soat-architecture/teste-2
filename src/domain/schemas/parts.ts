import {z} from 'zod'
import { createSchema } from 'zod-openapi'
import { decimalToNumber, toDate } from '../../shared/utils/helppers'
import {v4 as uuidv4} from "uuid";

export const partSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(3, { message: "Nome deve ter no mínimo 3 caracteres" }).max(255),
    description: z.string().nullable().optional(),
    unitPrice: decimalToNumber.describe('Preco unitario do produto (number)'),
    stockQuantity: z.number().describe('Quantidade em estoque (number)'),
    minQuantity: z.number().describe('Quantidade minima que deverá alertar para que seja feita uma nova compra (number)'),
    created_at: toDate.optional(),
    updated_at: toDate.optional(),
})

export const createPartSchema = z.object({
    name: z.string().min(3, { message: "Nome deve ter no mínimo 3 caracteres" }).max(255),
    description: z.string().nullable().optional(),
    unitPrice: decimalToNumber.describe('Preco unitario do produto (number)'),
    stockQuantity: z.number().describe('Quantidade em estoque (number)'),
    minQuantity: z.number().describe('Quantidade minima que deverá alertar para que seja feita uma nova compra (number)'),
})

export const updatePartSchema = z.object({
    name: z.string().min(3, { message: "Nome deve ter no mínimo 3 caracteres" }).max(255),
    description: z.string().nullable().optional(),
    unitPrice: decimalToNumber.describe('Preco unitario do produto (number)'),
    stockQuantity: z.number().describe('Quantidade em estoque (number)'),
    minQuantity: z.number().describe('Quantidade minima que deverá alertar para que seja feita uma nova compra (number)'),
})

export type Part = z.infer<typeof partSchema>
export type CreatePartInput = z.infer<typeof createPartSchema>
export type UpdatePartInput = z.infer<typeof updatePartSchema>

export const partSchemaSwagger = createSchema(partSchema)
export const createPartSchemaSwagger = createSchema(createPartSchema)
export const updatePartSchemaSwagger = createSchema(updatePartSchema)
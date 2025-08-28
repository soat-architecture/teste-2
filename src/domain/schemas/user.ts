import { createDocument, createSchema } from 'zod-openapi';
import { z } from 'zod'
import { vehicleSchema } from './vehicle'
import { knex } from '../../interfaces/database/db'

const isCpfOrCnpj = (doc: string): boolean => {
    const cleanedDoc = doc.replace(/\D/g, '');
    return /^\d{11}$/.test(cleanedDoc) || /^\d{14}$/.test(cleanedDoc);
};

export const documentSchema = z.string()
    .min(11, { message: "Documento deve ter pelo menos 11 dígitos" })
    .max(14, { message: "Documento deve ter no máximo 14 dígitos" })
    .refine(isCpfOrCnpj, {
        message: "CPF ou CNPJ inválido",
    })
    .meta({
        description: "Documento de identificação do cliente (ex.: CPF, CNPJ)"
    });

export const userSchema = z.object({
    name: z.string().min(3, { message: "Nome deve ter no mínimo 3 caracteres" }),
    password: z
        .string()
        .min(8, { message: "Senha deve ter pelo menos 8 caracteres" })
        .max(64, { message: "Senha deve ter no máximo 64 caracteres" }),
    document: documentSchema,
    role_id: z.string().uuid().meta({
        description: 'Id da regra onde esse usuario se encaixa'
    }),

}).meta({
    description: "Dados necessários para criar ou atualizar um cliente"
});



export const userDTOSchema = z.object({
    id: z.string().uuid().optional().meta({
        description: "Identificador único do cliente (UUID)",
        example: "a3b1c1d0-4f1a-11ee-be56-0242ac120002"
    }),
    name: z.string()
        .min(3, { message: "Nome deve ter no mínimo 3 caracteres" })
        .meta({
            description: "Nome completo do cliente",
            example: "Maria Silva"
        }),
    document: documentSchema,
    role_id: z.string().uuid().meta({
        description: 'Id da regra onde esse usuario se encaixa'
    }),
}).meta({
    description: "Representação completa do cliente retornada pela API"
});

export const userWithVehiclesSchema = userSchema.extend({
    vehicles: z.array(vehicleSchema),
});

export type User = z.infer<typeof userSchema>;
export type UserDTO = z.infer<typeof userDTOSchema>;

export const userSchemaSwagger = createSchema(userSchema);
export const userResponseSchemaSwagger = createSchema(userDTOSchema);


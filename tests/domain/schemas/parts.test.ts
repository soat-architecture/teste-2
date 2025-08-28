import {
    CreateServiceInput,
    Service,
    serviceSchema,
    createServiceSchema,
    UpdateServiceInput, updateServiceSchema
} from '../../../src/domain/schemas/services'
import { v4 as uuidv4 } from 'uuid'
import {createPartSchema, partSchema} from "../../../src/domain/schemas/parts";

describe('Parts Schema', () => {
    it('Should be validate a valid schema', () => {
        const validSchemaCreated = {
            name: 'nome da peças',
            description: 'descricao e detalhes do que vem na peca',
            unitPrice: 100.00,
            stockQuantity: 10,
            minQuantity: 3,
        };

        const parsedService = createPartSchema.parse(validSchemaCreated);

        expect(parsedService).toEqual(validSchemaCreated);
    })
    it('Should be validate data response get in DB schema', () => {
        const validSchemaResponse = {
            id: uuidv4(),
            name: 'nome da peças',
            description: 'descricao e detalhes do que vem na peca',
            unitPrice: 100.00,
            stockQuantity: 10,
            minQuantity: 3,
            created_at: new Date(),
            updated_at: new Date()
        };

        const parsedService = partSchema.parse(validSchemaResponse);

        expect(parsedService).toMatchObject({
            ...validSchemaResponse,
            created_at: expect.any(Date),
            updated_at: expect.any(Date)
        });
    })
    it('Should be validate a invalid password schema', () => {
        const updateService: UpdateServiceInput = {
            name: 'Troca de oleo',
            value: 300.40,
            description: 'teste description for parse',
        };

        const parsedService = updateServiceSchema.parse(updateService);

        expect(parsedService).toEqual(updateService);
    })
})
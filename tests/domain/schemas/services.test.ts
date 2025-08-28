import {
    CreateServiceInput,
    Service,
    serviceSchema,
    createServiceSchema,
    UpdateServiceInput, updateServiceSchema
} from '../../../src/domain/schemas/services'
import { v4 as uuidv4 } from 'uuid'

describe('Service Schema', () => {
    it('Should be validate a valid service schema', () => {
        const validServiceCreated: CreateServiceInput = {
            name: 'Troca de oleo',
            value: 300.40,
            description: 'teste description for parse',
        };

        const parsedService = createServiceSchema.parse(validServiceCreated);

        expect(parsedService).toEqual(validServiceCreated);
    })
    it('Should be validate data service get in DB schema', () => {
        const serviceReturn: Service = {
            id: uuidv4(),
            name: 'Troca de oleo',
            value: 300.40,
            description: 'teste description for parse',
            created_at: new Date(),
            updated_at: new Date()
        };

        const parsedService = serviceSchema.parse(serviceReturn);

        expect(parsedService).toEqual(serviceReturn);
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
import { userSchema } from '../../../src/domain/schemas/user'

describe('User Schema', () => {
    it('Should be validate a valid User schema', () => {
        const validUser = {
            name: 'João da Silva',
            document: '123.456.789-00',
            password: '12345678',
            role_id: '15fcb5e5-374e-4e0b-9a03-c7411dee8760',
        };

        const parsedUser = userSchema.parse(validUser);

        expect(parsedUser).toEqual(validUser);
    })
    it('Should be validate a invalid document schema', () => {
        const invalidUser = {
            name: 'João da Silva',
            document: '123.456.789',
            password: '12345678',
        };

        expect(() => {
            userSchema.parse(invalidUser);
        }).toThrow();
    })
    it('Should be validate a invalid password schema', () => {
        const invalidUser = {
            name: 'João da Silva',
            document: '123.456.789',
            password: '123',
        };

        expect(() => {
            userSchema.parse(invalidUser);
        }).toThrow();
    })
})
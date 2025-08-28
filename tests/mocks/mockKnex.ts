const mockWhere = jest.fn().mockReturnThis();
const mockFirst = jest.fn();
const mockInsert = jest.fn().mockReturnThis();
const mockReturning = jest.fn();
const mockSelect = jest.fn();

jest.mock('../../src/interfaces/database/db', () => {
    return {
        knex: jest.fn(() => ({
            where: mockWhere,
            first: mockFirst,
            insert: mockInsert,
            returning: mockReturning,
            select: mockSelect
        })),
        mockWhere,
        mockFirst,
        mockInsert,
        mockReturning,
        mockSelect
    };
});

export { mockWhere, mockFirst, mockInsert, mockReturning, mockSelect };

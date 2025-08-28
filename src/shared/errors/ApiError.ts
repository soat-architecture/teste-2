export class ApiError extends Error {
    public readonly statusCode: number;
    public readonly details?: any;

    constructor(message: string, statusCode: number, details?: any) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
    }
}

export class BadRequestError extends ApiError {
    public readonly details?: any[];

    constructor(message: string = "Requisição inválida.", details?: any[]) {
        super(message, 400);
        this.details = details;
    }
}

export class UnauthorizedError extends ApiError {
    constructor(message: string = "Acesso não autorizado") {
        super(message, 401);
    }
}

export class ForbiddenError extends ApiError {
    constructor(message: string = "Acesso proibido") {
        super(message, 403);
    }
}

export class NotFoundError extends ApiError {
    constructor(message: string = "Recurso não encontrado") {
        super(message, 404);
    }
}

export class ApiInternalError extends ApiError {
    constructor(message: string = "Falha na API") {
        super(message, 500);
    }
}
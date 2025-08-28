import swaggerJSDoc from 'swagger-jsdoc';
import {SwaggerTheme, SwaggerThemeName} from 'swagger-themes';
import {
    userSchemaSwagger,
    userResponseSchemaSwagger
} from "./src/domain/schemas/user";
import { vehicleResponseSchemaSwagger, vehicleSchemaSwagger} from "./src/domain/schemas/vehicle";
import {createServiceSchemaSwagger, serviceSchemaSwagger} from "./src/domain/schemas/services";
import {createPartSchemaSwagger, partSchemaSwagger} from "./src/domain/schemas/parts";

const theme = new SwaggerTheme();

const originalSpec = swaggerJSDoc({
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Oficina API',
            version: '1.0.0',
            description: 'Documentação da API com autenticação JWT',
        },
        servers: [
            { url: 'http://localhost:3000/api' },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            theme: {

            }
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ['./src/interfaces/http/routes/*.ts'],
});

const swaggerOptions = {
    explorer: true,
    customCss: theme.getBuffer('dracula' as SwaggerThemeName),
    supportedSubmitMethods: [],
};

const swaggerSpec = JSON.parse(JSON.stringify(originalSpec))

swaggerSpec.components = swaggerSpec.components || {}
swaggerSpec.components.schemas = swaggerSpec.components.schemas || {}

swaggerSpec.components.schemas.UserCreate = userSchemaSwagger.schema
swaggerSpec.components.schemas.UserResponse = userResponseSchemaSwagger.schema
swaggerSpec.components.schemas.VehicleCreate = vehicleSchemaSwagger.schema
swaggerSpec.components.schemas.VehicleResponse = vehicleResponseSchemaSwagger.schema
swaggerSpec.components.schemas.ServiceCreate = createServiceSchemaSwagger.schema
swaggerSpec.components.schemas.ServiceResponse = serviceSchemaSwagger.schema
swaggerSpec.components.schemas.PartCreate = createPartSchemaSwagger.schema
swaggerSpec.components.schemas.PartResponse = partSchemaSwagger.schema


export { swaggerSpec, swaggerOptions };
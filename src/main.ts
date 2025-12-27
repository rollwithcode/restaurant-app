import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import {
  ConsoleLogger,
  Logger,
  RequestMethod,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Environment } from './shared/config/env.validation';
import { ResponseInterceptor } from './shared/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      prefix: 'Ordering',
      logLevels: ['debug', 'log', 'warn', 'error'],
    }),
  });

  const logger = new Logger('APP');

  const configService = app.get(ConfigService);
  const port = configService.get('app.port');
  const isDevelopment = configService.get('app.env') == Environment.Development;
  const frontendUrl = configService.get('app.frontendUrl');

  // Enable CORS
  app.enableCors({
    origin: isDevelopment ? '*' : frontendUrl,
    credentials: true,
  });

  app.setGlobalPrefix('api', {
    exclude: [{ path: '/', method: RequestMethod.GET }],
  });

  app.enableVersioning({
    defaultVersion: '1',
    type: VersioningType.URI,
  });

  // Swagger Configuration
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Ordering API')
    .setDescription(
      `
## QR Code-Based Restaurant Ordering System

This API powers a QR code-based ordering system where customers scan table QR codes to browse the menu and place orders.

### Authentication
- **Table Session Token**: JWT token embedded in QR codes. Include in requests as \`Authorization: Bearer <token>\`
- Customer endpoints require a valid table session token
- Staff endpoints are currently public (authentication to be added)

### WebSocket
Real-time order updates available at \`ws://localhost:${port}/orders\`

### Flow
1. Staff generates QR code for a table via \`POST /api/v1/qr/generate\`
2. Customer scans QR code → gets redirected to menu with token
3. Customer browses menu via \`GET /api/v1/items/menu\`
4. Customer places order via \`POST /api/v1/orders\` with token
5. Staff receives real-time updates via WebSocket
      `,
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Table session token from QR code',
      },
      'table-token',
    )
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Admin JWT token from /api/v1/admin/auth/login',
      },
      'admin-token',
    )
    .addTag('Admin Auth', 'Admin authentication')
    .addTag('Categories', 'Category management (Admin)')
    .addTag('Menu', 'Browse menu items and categories')
    .addTag('Orders', 'Place and manage orders')
    .addTag('QR Codes', 'Generate and validate QR codes for tables')
    .addTag('General', 'Company info and social links')
    .addTag('Posts', 'Social media posts')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
    },
  });

  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalPipes(
    new ValidationPipe({
      enableDebugMessages: isDevelopment,
      transform: true,
      whitelist: true,
    }),
  );

  app.enableShutdownHooks();

  await app.listen(port, async () => {
    logger.log(
      `The application is running on ${isDevelopment ? `http://localhost:${port}` : await app.getUrl()}`,
    );
    logger.log(`Swagger docs available at http://localhost:${port}/docs`);
    logger.log(`WebSocket server is available at ws://localhost:${port}/orders`);
  });
}

bootstrap().catch((err) => {
  Logger.fatal(`Failed to start app: ${err}`, 'APP');
  process.exit(1);
});

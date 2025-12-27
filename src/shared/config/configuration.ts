import { Environment } from './env.validation';

interface AppConfig {
  env: string;
  port: number;
  frontendUrl: string;
}

interface DatabaseConfig {
  uri: string;
  name?: string;
}

interface JwtConfig {
  secret: string;
  tableTokenExpiryHours: number;
}

interface AdminConfig {
  email: string;
  password: string;
}

export default (): {
  app: AppConfig;
  db: DatabaseConfig;
  jwt: JwtConfig;
  admin: AdminConfig;
} => ({
  app: {
    env: process.env.NODE_ENV ?? Environment.Development,
    port: parseInt(process.env.PORT ?? '3000', 10),
    frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:3000',
  },
  db: {
    uri: process.env.DB_URI!,
    name: process.env.DB_NAME ?? 'ordering',
  },
  jwt: {
    secret: process.env.JWT_SECRET!,
    tableTokenExpiryHours: parseInt(
      process.env.JWT_TABLE_TOKEN_EXPIRY_HOURS ?? '3',
      10,
    ),
  },
  admin: {
    email: process.env.ADMIN_EMAIL!,
    password: process.env.ADMIN_PASSWORD!,
  },
});

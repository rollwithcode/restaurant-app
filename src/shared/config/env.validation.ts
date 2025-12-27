import { plainToInstance } from 'class-transformer';
import {
  IsDefined,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
  validateSync,
} from 'class-validator';

export enum Environment {
  Development = 'development',
  Production = 'production',
}

class EnvironmentVariables {
  // App
  @IsEnum(Environment)
  @IsDefined()
  NODE_ENV: Environment;

  @IsNumber()
  @Min(0)
  @Max(65535)
  PORT: number;

  @IsString()
  @IsOptional()
  FRONTEND_URL?: string;

  // Database
  @IsString()
  @IsDefined()
  DB_URI: string;

  @IsString()
  @IsOptional()
  DB_NAME?: string;

  // JWT
  @IsString()
  @IsDefined()
  JWT_SECRET: string;

  @IsNumber()
  @IsOptional()
  JWT_TABLE_TOKEN_EXPIRY_HOURS?: number;

  // Admin Auth
  @IsString()
  @IsDefined()
  ADMIN_EMAIL: string;

  @IsString()
  @IsDefined()
  ADMIN_PASSWORD: string;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }
  return validatedConfig;
}

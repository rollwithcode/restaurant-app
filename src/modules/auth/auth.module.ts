import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TokenService } from './services/token.service';
import { AdminAuthService } from './services/admin-auth.service';
import { TableAuthGuard } from './guards/table-auth.guard';
import { AdminGuard } from 'src/shared/guards/admin.guard';
import { AdminAuthController } from './controllers/admin-auth.controller';

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('jwt.secret'),
        signOptions: {
          expiresIn: `${configService.get<number>('jwt.tableTokenExpiryHours', 3)}h`,
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AdminAuthController],
  providers: [TokenService, AdminAuthService, TableAuthGuard, AdminGuard],
  exports: [TokenService, AdminAuthService, TableAuthGuard, AdminGuard, JwtModule],
})
export class AuthModule {}

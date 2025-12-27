import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AdminLoginDto } from '../dto/admin-login.dto';
import { AdminPayload, AdminSession } from '../interfaces/admin-session.interface';

@Injectable()
export class AdminAuthService {
  private readonly adminEmail: string;
  private readonly adminPassword: string;

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {
    this.adminEmail = this.configService.get<string>('admin.email')!;
    this.adminPassword = this.configService.get<string>('admin.password')!;
  }

  async login(dto: AdminLoginDto): Promise<{ access_token: string; expires_in: number }> {
    if (dto.email !== this.adminEmail || dto.password !== this.adminPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload: Omit<AdminPayload, 'iat' | 'exp'> = {
      sub: 'admin',
      email: this.adminEmail,
      role: 'admin',
    };

    const expiresIn = 24 * 60 * 60; // 24 hours in seconds

    const access_token = this.jwtService.sign(payload, {
      expiresIn: expiresIn,
    });

    return {
      access_token,
      expires_in: expiresIn,
    };
  }

  validateToken(token: string): AdminSession | null {
    try {
      const payload = this.jwtService.verify<AdminPayload>(token);

      if (payload.role !== 'admin') {
        return null;
      }

      return {
        email: payload.email,
        role: payload.role,
        issuedAt: new Date(payload.iat * 1000),
        expiresAt: new Date(payload.exp * 1000),
      };
    } catch {
      return null;
    }
  }
}

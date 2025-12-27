import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'crypto';
import {
  TableSession,
  TableSessionPayload,
} from '../interfaces/table-session.interface';

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  generateTableToken(tableNumber: number): { token: string; session: TableSession } {
    const sessionId = randomUUID();
    const expiryHours = this.configService.get<number>(
      'jwt.tableTokenExpiryHours',
      3,
    );

    const payload: Omit<TableSessionPayload, 'iat' | 'exp'> = {
      table_number: tableNumber,
      session_id: sessionId,
    };

    const token = this.jwtService.sign(payload, {
      expiresIn: `${expiryHours}h`,
    });

    const session = this.decodeSession(token);
    return { token, session };
  }

  validateToken(token: string): TableSession | null {
    try {
      const payload = this.jwtService.verify<TableSessionPayload>(token);
      return this.payloadToSession(payload);
    } catch {
      return null;
    }
  }

  decodeSession(token: string): TableSession {
    const payload = this.jwtService.decode<TableSessionPayload>(token);
    return this.payloadToSession(payload);
  }

  private payloadToSession(payload: TableSessionPayload): TableSession {
    return {
      tableNumber: payload.table_number,
      sessionId: payload.session_id,
      issuedAt: new Date(payload.iat * 1000),
      expiresAt: new Date(payload.exp * 1000),
    };
  }
}

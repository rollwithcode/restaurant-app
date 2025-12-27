import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as QRCode from 'qrcode';
import { TokenService } from '../auth/services/token.service';
import { TableSession } from '../auth/interfaces/table-session.interface';

export interface QrResult {
  tableNumber: number;
  qrCode: string;
  token: string;
  session: TableSession;
}

@Injectable()
export class QrService {
  constructor(
    private readonly tokenService: TokenService,
    private readonly configService: ConfigService,
  ) {}

  async generateTableQr(tableNumber: number): Promise<QrResult> {
    const { token, session } = this.tokenService.generateTableToken(tableNumber);

    const frontendUrl = this.configService.get<string>('app.frontendUrl');
    const orderUrl = `${frontendUrl}/menu?token=${token}`;

    const qrCode = await QRCode.toDataURL(orderUrl, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 300,
    });

    return {
      tableNumber,
      qrCode,
      token,
      session,
    };
  }

  async generateBulkQr(tableNumbers: number[]): Promise<QrResult[]> {
    return Promise.all(
      tableNumbers.map((tableNumber) => this.generateTableQr(tableNumber)),
    );
  }

  validateToken(token: string): TableSession | null {
    return this.tokenService.validateToken(token);
  }
}

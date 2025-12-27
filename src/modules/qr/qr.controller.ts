import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Admin } from 'src/shared/decorators/admin.decorator';
import {
  ApiResponseWithArrayModel,
  ApiResponseWithModel,
} from 'src/shared/decorators/api-response.decorator';
import {
  GenerateBulkQrDto,
  GenerateQrDto,
  QrResponseDto,
  ValidateTokenResponseDto,
} from './dto/generate-qr.dto';
import { QrService } from './qr.service';

@ApiTags('QR Codes')
@Controller('qr')
export class QrController {
  constructor(private readonly qrService: QrService) {}

  @Post('generate')
  @Admin()
  @ApiOperation({
    summary: 'Generate QR code for table',
    description:
      'Generate a QR code containing a JWT token for a specific table. Admin endpoint.',
  })
  @ApiBody({ type: GenerateQrDto })
  @ApiResponseWithModel(QrResponseDto, 201, 'QR code generated successfully')
  async generateQr(@Body() dto: GenerateQrDto): Promise<QrResponseDto> {
    const result = await this.qrService.generateTableQr(dto.table_number);
    return {
      table_number: result.tableNumber,
      qr_code: result.qrCode,
      token: result.token,
      expires_at: result.session.expiresAt,
    };
  }

  @Post('bulk')
  @Admin()
  @ApiOperation({
    summary: 'Generate QR codes for multiple tables',
    description: 'Generate QR codes for multiple tables at once. Admin endpoint.',
  })
  @ApiBody({ type: GenerateBulkQrDto })
  @ApiResponseWithArrayModel(QrResponseDto, 201, 'QR codes generated successfully')
  async generateBulkQr(
    @Body() dto: GenerateBulkQrDto,
  ): Promise<QrResponseDto[]> {
    const results = await this.qrService.generateBulkQr(dto.table_numbers);
    return results.map((result) => ({
      table_number: result.tableNumber,
      qr_code: result.qrCode,
      token: result.token,
      expires_at: result.session.expiresAt,
    }));
  }

  @Get('validate')
  @ApiOperation({
    summary: 'Validate token',
    description: 'Validate a table session token and return session information',
  })
  @ApiQuery({ name: 'token', type: String, required: true })
  @ApiResponseWithModel(ValidateTokenResponseDto, 200, 'Token validation result')
  validateToken(@Query('token') token: string): ValidateTokenResponseDto {
    const session = this.qrService.validateToken(token);
    if (!session) {
      return { valid: false };
    }
    return {
      valid: true,
      table_number: session.tableNumber,
      session_id: session.sessionId,
      expires_at: session.expiresAt,
    };
  }
}

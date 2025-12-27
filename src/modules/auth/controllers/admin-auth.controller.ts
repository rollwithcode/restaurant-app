import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  ApiResponseWithModel,
  ApiResponseNoModel,
} from 'src/shared/decorators/api-response.decorator';
import { AdminLoginDto, AdminLoginResponseDto } from '../dto/admin-login.dto';
import { AdminAuthService } from '../services/admin-auth.service';

@ApiTags('Admin Auth')
@Controller('admin/auth')
export class AdminAuthController {
  constructor(private readonly adminAuthService: AdminAuthService) {}

  @Post('login')
  @ApiOperation({
    summary: 'Admin login',
    description: 'Authenticate as admin and receive a JWT token',
  })
  @ApiBody({ type: AdminLoginDto })
  @ApiResponseWithModel(AdminLoginResponseDto, 200, 'Login successful')
  @ApiResponseNoModel(401, 'Invalid credentials')
  async login(@Body() dto: AdminLoginDto): Promise<AdminLoginResponseDto> {
    const result = await this.adminAuthService.login(dto);
    return {
      access_token: result.access_token,
      token_type: 'bearer',
      expires_in: result.expires_in,
    };
  }
}

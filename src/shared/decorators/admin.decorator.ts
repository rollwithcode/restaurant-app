import { applyDecorators, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AdminGuard } from '../guards/admin.guard';

export const Admin = () =>
  applyDecorators(UseGuards(AdminGuard), ApiBearerAuth('admin-token'));

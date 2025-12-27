import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { Admin } from 'src/shared/decorators/admin.decorator';
import {
  ApiResponseWithArrayModel,
  ApiResponseWithModel,
  ApiResponseNoModel,
} from 'src/shared/decorators/api-response.decorator';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CompanyResponseDto } from './dto/company-response.dto';
import { CreateSocialLinkDto } from './dto/create-social-link.dto';
import { UpdateSocialLinkDto } from './dto/update-social-link.dto';
import { SocialLinkResponseDto } from './dto/social-link-response.dto';
import { GeneralService } from './general.service';

@ApiTags('General')
@Controller()
export class GeneralController {
  constructor(private readonly generalService: GeneralService) {}

  // ==================== Company Endpoints ====================

  @Get('company')
  @ApiOperation({
    summary: 'Get company info',
    description: 'Returns the restaurant company information',
  })
  @ApiResponseWithModel(CompanyResponseDto, 200, 'Company info retrieved')
  async getCompany() {
    return this.generalService.getCompany();
  }

  @Put('company')
  @Admin()
  @ApiOperation({
    summary: 'Update company info',
    description: 'Update the restaurant company information (Admin)',
  })
  @ApiBody({ type: UpdateCompanyDto })
  @ApiResponseWithModel(CompanyResponseDto, 200, 'Company info updated')
  async updateCompany(@Body() dto: UpdateCompanyDto) {
    return this.generalService.updateCompany(dto);
  }

  // ==================== Social Links Endpoints ====================

  @Post('social-links')
  @Admin()
  @ApiOperation({
    summary: 'Create social link',
    description: 'Add a new social media link (Admin)',
  })
  @ApiBody({ type: CreateSocialLinkDto })
  @ApiResponseWithModel(SocialLinkResponseDto, 201, 'Social link created')
  @ApiResponseNoModel(400, 'Validation error')
  async createSocialLink(@Body() dto: CreateSocialLinkDto) {
    return this.generalService.createSocialLink(dto);
  }

  @Get('social-links')
  @ApiOperation({
    summary: 'Get all social links',
    description: 'Returns all social media links',
  })
  @ApiResponseWithArrayModel(SocialLinkResponseDto, 200, 'Social links retrieved')
  async getAllSocialLinks() {
    return this.generalService.getAllSocialLinks();
  }

  @Get('social-links/:id')
  @ApiOperation({
    summary: 'Get social link by ID',
    description: 'Returns a specific social link',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439015' })
  @ApiResponseWithModel(SocialLinkResponseDto, 200, 'Social link retrieved')
  @ApiResponseNoModel(404, 'Social link not found')
  async getSocialLinkById(@Param('id') id: string) {
    return this.generalService.getSocialLinkById(id);
  }

  @Patch('social-links/:id')
  @Admin()
  @ApiOperation({
    summary: 'Update social link',
    description: 'Update an existing social link (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439015' })
  @ApiBody({ type: UpdateSocialLinkDto })
  @ApiResponseWithModel(SocialLinkResponseDto, 200, 'Social link updated')
  @ApiResponseNoModel(404, 'Social link not found')
  async updateSocialLink(
    @Param('id') id: string,
    @Body() dto: UpdateSocialLinkDto,
  ) {
    return this.generalService.updateSocialLink(id, dto);
  }

  @Delete('social-links/:id')
  @Admin()
  @ApiOperation({
    summary: 'Delete social link',
    description: 'Delete a social link (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439015' })
  @ApiResponseNoModel(200, 'Social link deleted')
  @ApiResponseNoModel(404, 'Social link not found')
  async deleteSocialLink(@Param('id') id: string) {
    await this.generalService.deleteSocialLink(id);
    return { message: 'Social link deleted successfully' };
  }
}

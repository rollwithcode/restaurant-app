import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Company, CompanyDocument } from './schemas/company.schema';
import { SocialLink, SocialLinkDocument } from './schemas/social-link.schema';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CreateSocialLinkDto } from './dto/create-social-link.dto';
import { UpdateSocialLinkDto } from './dto/update-social-link.dto';

@Injectable()
export class GeneralService {
  constructor(
    @InjectModel(Company.name) private companyModel: Model<CompanyDocument>,
    @InjectModel(SocialLink.name)
    private socialLinkModel: Model<SocialLinkDocument>,
  ) {}

  // ==================== Company (Singleton) ====================

  async getCompany(): Promise<CompanyDocument> {
    let company = await this.companyModel.findOne();

    if (!company) {
      company = await this.companyModel.create({
        name: 'My Restaurant',
        slug: 'my-restaurant',
      });
    }

    return company;
  }

  async updateCompany(dto: UpdateCompanyDto): Promise<CompanyDocument> {
    let company = await this.companyModel.findOne();

    if (!company) {
      company = await this.companyModel.create({
        name: dto.name || 'My Restaurant',
        slug: dto.slug || 'my-restaurant',
        ...dto,
      });
    } else {
      Object.assign(company, dto);
      await company.save();
    }

    return company;
  }

  // ==================== Social Links CRUD ====================

  async createSocialLink(dto: CreateSocialLinkDto): Promise<SocialLinkDocument> {
    const socialLink = new this.socialLinkModel(dto);
    return socialLink.save();
  }

  async getAllSocialLinks(): Promise<SocialLinkDocument[]> {
    return this.socialLinkModel.find().sort({ created_at: -1 });
  }

  async getSocialLinkById(id: string): Promise<SocialLinkDocument> {
    const socialLink = await this.socialLinkModel.findById(id);
    if (!socialLink) {
      throw new NotFoundException('Social link not found');
    }
    return socialLink;
  }

  async updateSocialLink(
    id: string,
    dto: UpdateSocialLinkDto,
  ): Promise<SocialLinkDocument> {
    const socialLink = await this.socialLinkModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!socialLink) {
      throw new NotFoundException('Social link not found');
    }
    return socialLink;
  }

  async deleteSocialLink(id: string): Promise<void> {
    const result = await this.socialLinkModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException('Social link not found');
    }
  }
}

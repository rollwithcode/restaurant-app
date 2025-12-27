import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GeneralController } from './general.controller';
import { GeneralService } from './general.service';
import { Company, CompanySchema } from './schemas/company.schema';
import { SocialLink, SocialLinkSchema } from './schemas/social-link.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Company.name, schema: CompanySchema },
      { name: SocialLink.name, schema: SocialLinkSchema },
    ]),
  ],
  controllers: [GeneralController],
  providers: [GeneralService],
  exports: [MongooseModule],
})
export class GeneralModule {}

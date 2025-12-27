import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CompanyDocument = HydratedDocument<Company>;

export class Address {
  street?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
}

export class OpeningHours {
  monday?: string;
  tuesday?: string;
  wednesday?: string;
  thursday?: string;
  friday?: string;
  saturday?: string;
  sunday?: string;
}

export class Contact {
  phone?: string;
  email?: string;
  website?: string;
}

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Company {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true, unique: true })
  slug: string;

  @Prop({ type: Object })
  address: Address;

  @Prop({ type: Object })
  opening_hours: OpeningHours;

  @Prop({ type: Object })
  contact: Contact;

  @Prop({ type: Object })
  info: Record<string, unknown>;
}

export const CompanySchema = SchemaFactory.createForClass(Company);

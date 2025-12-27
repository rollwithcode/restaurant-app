import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SocialLinkDocument = HydratedDocument<SocialLink>;

@Schema({ timestamps: { createdAt: 'created_at' } })
export class SocialLink {
  @Prop({ type: String, required: true })
  platform: string;

  @Prop({ type: String, required: true })
  url: string;

  @Prop({ type: String })
  label: string;
}

export const SocialLinkSchema = SchemaFactory.createForClass(SocialLink);

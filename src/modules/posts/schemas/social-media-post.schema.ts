import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SocialMediaPostDocument = HydratedDocument<SocialMediaPost>;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class SocialMediaPost {
  @Prop({ type: String, required: true })
  platform: string;

  @Prop({ type: String, required: true })
  post_id: string;

  @Prop({ type: String, required: true })
  post_url: string;

  @Prop({ type: String })
  embed_url: string;

  @Prop({ type: String })
  media_type: string;

  @Prop({ type: String })
  title: string;

  @Prop({ type: String })
  description: string;

  @Prop({ type: String })
  thumbnail_url: string;

  @Prop({ type: Date })
  posted_at: Date;
}

export const SocialMediaPostSchema =
  SchemaFactory.createForClass(SocialMediaPost);

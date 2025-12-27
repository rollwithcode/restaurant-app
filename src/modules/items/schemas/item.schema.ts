import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ItemDocument = HydratedDocument<Item>;

@Schema({ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class Item {
  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  category_id: Types.ObjectId;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true, unique: true })
  slug: string;

  @Prop({ type: String })
  description: string;

  @Prop({ type: [String], default: [] })
  ingredients: string[];

  @Prop({ type: Number, required: true })
  price: number;

  @Prop({ type: Number })
  time_to_prepare: number;

  @Prop({ type: Boolean, default: true })
  available: boolean;

  @Prop({ type: Object })
  metadata: Record<string, unknown>;
}

export const ItemSchema = SchemaFactory.createForClass(Item);

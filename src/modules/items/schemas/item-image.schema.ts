import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ItemImageDocument = HydratedDocument<ItemImage>;

@Schema({ timestamps: { createdAt: 'created_at' }, _id: true })
export class ItemImage {
  @Prop({ type: Types.ObjectId, ref: 'Item', required: true })
  item_id: Types.ObjectId;

  @Prop({ type: String, required: true })
  url: string;

  @Prop({ type: String })
  alt: string;

  @Prop({ type: Number, default: 0 })
  order: number;
}

export const ItemImageSchema = SchemaFactory.createForClass(ItemImage);

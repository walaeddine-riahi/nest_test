import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PostDocument = Post & Document;

@Schema()
export class Post {
  @Prop({ required: true, minlength: 5 })
  title: string;

  @Prop({ required: true, minlength: 10 })
  description: string;

  @Prop({ default: Date.now })
  created_at: Date;

  @Prop({ default: false })
  status: boolean;
}

export const PostSchema = SchemaFactory.createForClass(Post);

// Hook qui change le status à true avant l'insertion
PostSchema.pre('save', function () {
  if (this.isNew) {
    this.status = true;
  }
  if (!this.created_at) {
    this.created_at = new Date();
  }
});

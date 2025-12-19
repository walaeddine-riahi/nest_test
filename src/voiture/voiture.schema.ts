import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type VoitureDocument = Voiture & Document;

@Schema()
export class Voiture {
  @Prop({ required: true })
  marque: string;

  @Prop({ required: true, type: Number })
  prix: number;

  @Prop({ default: Date.now })
  date: Date;
}

export const VoitureSchema = SchemaFactory.createForClass(Voiture);

// Hook pour initialiser la date avant l'insertion
VoitureSchema.pre('save', function () {
  if (!this.date) {
    this.date = new Date();
  }
});

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VoitureController } from './voiture.controller';
import { VoitureService } from './voiture.service';
import { Voiture, VoitureSchema } from './voiture.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Voiture.name, schema: VoitureSchema }]),
  ],
  controllers: [VoitureController],
  providers: [VoitureService],
})
export class VoitureModule {}

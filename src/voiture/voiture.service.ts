import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Voiture, VoitureDocument } from './voiture.schema';
import { CreateVoitureDto } from './dto/create-voiture.dto';
import { UpdateVoitureDto } from './dto/update-voiture.dto';

@Injectable()
export class VoitureService {
  constructor(
    @InjectModel(Voiture.name) private voitureModel: Model<VoitureDocument>,
  ) {}

  // Créer une voiture
  async create(createVoitureDto: CreateVoitureDto): Promise<Voiture> {
    const createdVoiture = new this.voitureModel(createVoitureDto);
    return createdVoiture.save();
  }

  // Récupérer toutes les voitures
  async findAll(): Promise<Voiture[]> {
    return this.voitureModel.find().exec();
  }

  // Récupérer une voiture par ID
  async findOne(id: string): Promise<Voiture | null> {
    return this.voitureModel.findById(id).exec();
  }

  // Mettre à jour une voiture
  async update(id: string, updateVoitureDto: UpdateVoitureDto): Promise<Voiture | null> {
    return this.voitureModel
      .findByIdAndUpdate(id, updateVoitureDto, { new: true })
      .exec();
  }

  // Supprimer une voiture
  async remove(id: string): Promise<Voiture | null> {
    return this.voitureModel.findByIdAndDelete(id).exec();
  }

  // Afficher la somme des prix des voitures pour chaque marque
  async getSommeParMarque(): Promise<any[]> {
    return this.voitureModel.aggregate([
      {
        $group: {
          _id: '$marque',
          sommePrix: { $sum: '$prix' },
          nombreVoitures: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          marque: '$_id',
          sommePrix: 1,
          nombreVoitures: 1,
        },
      },
      {
        $sort: { sommePrix: -1 },
      },
    ]);
  }
}

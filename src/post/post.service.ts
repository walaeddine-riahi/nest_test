import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(
    @InjectModel(Post.name) private postModel: Model<PostDocument>,
  ) {}

  // Créer un post
  async create(createPostDto: CreatePostDto): Promise<Post> {
    const createdPost = new this.postModel(createPostDto);
    return createdPost.save();
  }

  // Récupérer tous les posts
  async findAll(): Promise<Post[]> {
    return this.postModel.find().exec();
  }

  // Récupérer un post par ID
  async findOne(id: string): Promise<Post | null> {
    return this.postModel.findById(id).exec();
  }

  // Mettre à jour un post
  async update(id: string, updatePostDto: UpdatePostDto): Promise<Post | null> {
    return this.postModel
      .findByIdAndUpdate(id, updatePostDto, { new: true })
      .exec();
  }

  // Supprimer un post
  async remove(id: string): Promise<Post | null> {
    return this.postModel.findByIdAndDelete(id).exec();
  }

  // Récupérer les posts par status
  async findByStatus(status: boolean): Promise<Post[]> {
    return this.postModel.find({ status }).exec();
  }

  // Compter les posts par status
  async countByStatus(): Promise<any[]> {
    return this.postModel.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          status: '$_id',
          count: 1,
        },
      },
    ]);
  }

  // Regrouper la liste des posts avec leur somme par status
  async getPostsSummary(): Promise<any[]> {
    return this.postModel.aggregate([
      {
        $group: {
          _id: '$status',
          posts: {
            $push: {
              id: '$_id',
              title: '$title',
              description: '$description',
              created_at: '$created_at',
            },
          },
          totalPosts: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          status: '$_id',
          posts: 1,
          totalPosts: 1,
        },
      },
      {
        $sort: { status: -1 },
      },
    ]);
  }
}

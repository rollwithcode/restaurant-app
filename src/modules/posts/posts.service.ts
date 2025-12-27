import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  SocialMediaPost,
  SocialMediaPostDocument,
} from './schemas/social-media-post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(SocialMediaPost.name)
    private postModel: Model<SocialMediaPostDocument>,
  ) {}

  async createPost(dto: CreatePostDto): Promise<SocialMediaPostDocument> {
    const post = new this.postModel({
      ...dto,
      posted_at: dto.posted_at ? new Date(dto.posted_at) : undefined,
    });
    return post.save();
  }

  async getAllPosts(): Promise<SocialMediaPostDocument[]> {
    return this.postModel.find().sort({ created_at: -1 });
  }

  async getPostById(id: string): Promise<SocialMediaPostDocument> {
    const post = await this.postModel.findById(id);
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async getPostsByPlatform(platform: string): Promise<SocialMediaPostDocument[]> {
    return this.postModel
      .find({ platform: platform.toLowerCase() })
      .sort({ created_at: -1 });
  }

  async updatePost(
    id: string,
    dto: UpdatePostDto,
  ): Promise<SocialMediaPostDocument> {
    const updateData: Record<string, unknown> = { ...dto };
    if (dto.posted_at) {
      updateData.posted_at = new Date(dto.posted_at);
    }

    const post = await this.postModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async deletePost(id: string): Promise<void> {
    const result = await this.postModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException('Post not found');
    }
  }
}

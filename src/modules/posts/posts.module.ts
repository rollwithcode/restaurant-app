import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import {
  SocialMediaPost,
  SocialMediaPostSchema,
} from './schemas/social-media-post.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SocialMediaPost.name, schema: SocialMediaPostSchema },
    ]),
  ],
  providers: [PostsService],
  controllers: [PostsController],
  exports: [MongooseModule],
})
export class PostsModule {}

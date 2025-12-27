import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Admin } from 'src/shared/decorators/admin.decorator';
import {
  ApiResponseWithArrayModel,
  ApiResponseWithModel,
  ApiResponseNoModel,
} from 'src/shared/decorators/api-response.decorator';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { PostsService } from './posts.service';

@ApiTags('Posts')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @Admin()
  @ApiOperation({
    summary: 'Create post',
    description: 'Add a new social media post (Admin)',
  })
  @ApiBody({ type: CreatePostDto })
  @ApiResponseWithModel(PostResponseDto, 201, 'Post created successfully')
  @ApiResponseNoModel(400, 'Validation error')
  async createPost(@Body() dto: CreatePostDto) {
    return this.postsService.createPost(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all posts',
    description: 'Returns all social media posts',
  })
  @ApiResponseWithArrayModel(PostResponseDto, 200, 'Posts retrieved successfully')
  async getAllPosts() {
    return this.postsService.getAllPosts();
  }

  @Get('platform/:platform')
  @ApiOperation({
    summary: 'Get posts by platform',
    description: 'Returns all posts from a specific platform',
  })
  @ApiParam({ name: 'platform', example: 'instagram' })
  @ApiResponseWithArrayModel(PostResponseDto, 200, 'Posts retrieved successfully')
  async getPostsByPlatform(@Param('platform') platform: string) {
    return this.postsService.getPostsByPlatform(platform);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get post by ID',
    description: 'Returns a specific post',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439016' })
  @ApiResponseWithModel(PostResponseDto, 200, 'Post retrieved successfully')
  @ApiResponseNoModel(404, 'Post not found')
  async getPostById(@Param('id') id: string) {
    return this.postsService.getPostById(id);
  }

  @Patch(':id')
  @Admin()
  @ApiOperation({
    summary: 'Update post',
    description: 'Update an existing post (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439016' })
  @ApiBody({ type: UpdatePostDto })
  @ApiResponseWithModel(PostResponseDto, 200, 'Post updated successfully')
  @ApiResponseNoModel(404, 'Post not found')
  async updatePost(@Param('id') id: string, @Body() dto: UpdatePostDto) {
    return this.postsService.updatePost(id, dto);
  }

  @Delete(':id')
  @Admin()
  @ApiOperation({
    summary: 'Delete post',
    description: 'Delete a post (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439016' })
  @ApiResponseNoModel(200, 'Post deleted successfully')
  @ApiResponseNoModel(404, 'Post not found')
  async deletePost(@Param('id') id: string) {
    await this.postsService.deletePost(id);
    return { message: 'Post deleted successfully' };
  }
}

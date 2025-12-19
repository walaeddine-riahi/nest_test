import {
  Controller,
  Get,
  Post as HttpPost,
  Body,
  Patch,
  Put,
  Param,
  Delete,
  UsePipes,
  ValidationPipe,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostValidationPipe } from './pipes/post-validation.pipe';
import { StatusInterceptor } from './interceptors/status.interceptor';

@Controller('posts')
@UseInterceptors(StatusInterceptor)
export class PostController {
  constructor(private readonly postService: PostService) {}

  @HttpPost()
  @UsePipes(new ValidationPipe({ transform: true }))
  create(@Body(PostValidationPipe) createPostDto: CreatePostDto) {
    return this.postService.create(createPostDto);
  }

  @Get()
  findAll(@Query('status') status?: string) {
    if (status !== undefined) {
      const boolStatus = status === 'true';
      return this.postService.findByStatus(boolStatus);
    }
    return this.postService.findAll();
  }

  @Get('count-by-status')
  countByStatus() {
    return this.postService.countByStatus();
  }

  @Get('summary')
  getPostsSummary() {
    return this.postService.getPostsSummary();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postService.findOne(id);
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe({ transform: true }))
  updatePartial(
    @Param('id') id: string,
    @Body(PostValidationPipe) updatePostDto: UpdatePostDto,
  ) {
    return this.postService.update(id, updatePostDto);
  }

  @Put(':id')
  @UsePipes(new ValidationPipe({ transform: true }))
  updateFull(
    @Param('id') id: string,
    @Body(PostValidationPipe) updatePostDto: UpdatePostDto,
  ) {
    return this.postService.update(id, updatePostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postService.remove(id);
  }
}

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @UseInterceptors(FilesInterceptor('images', 10))
  create(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: CreateTaskDto,
    @Request() req,
  ) {
    const imagePaths = files?.map((f) => f.filename) || [];
    const parsedDto = {
      ...dto,
      images: imagePaths,
      sourceLocation: dto.sourceLocation && dto.sourceLocation !== 'null'
        ? JSON.parse(dto.sourceLocation)
        : null,
      destinationLocation: dto.destinationLocation && dto.destinationLocation !== 'null'
        ? JSON.parse(dto.destinationLocation)
        : null,
    };
    return this.tasksService.create(parsedDto, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll() {
    return this.tasksService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  @UseInterceptors(FilesInterceptor('images', 10))
  update(
    @Param('id') id: string,
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: UpdateTaskDto,
    @Request() req,
  ) {
    const parsedDto: any = {
      ...dto,
      sourceLocation: dto.sourceLocation && dto.sourceLocation !== 'null'
        ? JSON.parse(dto.sourceLocation)
        : null,
      destinationLocation: dto.destinationLocation && dto.destinationLocation !== 'null'
        ? JSON.parse(dto.destinationLocation)
        : null,
    };

    // Only update images if new files were uploaded
    if (files && files.length > 0) {
      parsedDto.images = files.map((f) => f.filename);
    }

    return this.tasksService.update(+id, parsedDto, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/assign')
  assign(
    @Param('id') id: string,
    @Body() body: { riderId: number },
  ) {
    return this.tasksService.assignTask(+id, body.riderId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('rider/:riderId')
  findByRider(@Param('riderId') riderId: string) {
    return this.tasksService.findByRider(+riderId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() body: { status: string },
  ) {
    return this.tasksService.updateTaskStatus(+id, body.status);
  }
}

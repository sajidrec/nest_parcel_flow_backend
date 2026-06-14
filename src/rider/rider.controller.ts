import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  HttpCode,
  HttpStatus,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RiderService } from './rider.service';
import { TasksService } from '../tasks/tasks.service';

@Controller('rider')
export class RiderController {
  constructor(
    private readonly riderService: RiderService,
    private readonly tasksService: TasksService,
  ) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() signInDto: Record<string, any>) {
    return this.riderService.login(signInDto.username, signInDto.password);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('tasks')
  getMyTasks(@Request() req) {
    return this.tasksService.findByRider(req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('tasks/:id')
  getTask(@Param('id') id: string) {
    return this.tasksService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('tasks/:id/status')
  updateTaskStatus(
    @Param('id') id: string,
    @Body() body: { status: string },
    @Request() req,
  ) {
    const task = this.tasksService.findOne(+id);
    if (task.assignedTo !== req.user.userId) {
      return { error: 'This task is not assigned to you' };
    }
    return this.tasksService.updateTaskStatus(+id, body.status);
  }
}
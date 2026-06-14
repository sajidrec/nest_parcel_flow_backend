import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

export type Task = {
  id: number;
  images: string[];
  title: string;
  description: string;
  sourceLocation: {
    latitude: number | null;
    longitude: number | null;
  } | null;
  destinationLocation: {
    latitude: number | null;
    longitude: number | null;
    name: string;
  } | null;
  weight: string;
  pricePerKg: string;
  totalPrice: number;
  createdBy: number;
  assignedTo: number | null; // rider userId
  status: string; // pending, assigned, in_progress, completed, cancelled
  createdAt: string;
  updatedAt: string;
};

type CreateTaskInput = CreateTaskDto & {
  images: string[];
  sourceLocation: { latitude: number | null; longitude: number | null } | null;
  destinationLocation: {
    latitude: number | null;
    longitude: number | null;
    name: string;
  } | null;
};

type UpdateTaskInput = UpdateTaskDto & {
  images: string[];
  sourceLocation: { latitude: number | null; longitude: number | null } | null;
  destinationLocation: {
    latitude: number | null;
    longitude: number | null;
    name: string;
  } | null;
};

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  create(dto: CreateTaskInput, userId: number): Task {
    const weight = dto.weight || '1';
    const pricePerKg = dto.pricePerKg || '1';
    const totalPrice = Number(weight || 0) * Number(pricePerKg || 0);

    const task: Task = {
      id: this.nextId++,
      images: dto.images || [],
      title: dto.title,
      description: dto.description || '',
      sourceLocation: dto.sourceLocation,
      destinationLocation: dto.destinationLocation,
      weight,
      pricePerKg,
      totalPrice,
      createdBy: userId,
      assignedTo: null,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  update(id: number, dto: UpdateTaskInput, userId: number): Task {
    const task = this.findOne(id);

    if (dto.images !== undefined) task.images = dto.images;
    if (dto.title !== undefined) task.title = dto.title;
    if (dto.description !== undefined) task.description = dto.description;
    if (dto.sourceLocation !== undefined)
      task.sourceLocation = dto.sourceLocation;
    if (dto.destinationLocation !== undefined)
      task.destinationLocation = dto.destinationLocation;
    if (dto.weight !== undefined) task.weight = dto.weight;
    if (dto.pricePerKg !== undefined) task.pricePerKg = dto.pricePerKg;

    task.totalPrice = Number(task.weight || 0) * Number(task.pricePerKg || 0);
    task.updatedAt = new Date().toISOString();
    task.createdBy = userId;

    return task;
  }

  remove(id: number): void {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    this.tasks.splice(index, 1);
  }

  assignTask(taskId: number, riderId: number): Task {
    const task = this.findOne(taskId);
    task.assignedTo = riderId;
    task.status = 'assigned';
    task.updatedAt = new Date().toISOString();
    return task;
  }

  findByRider(riderId: number): Task[] {
    return this.tasks.filter((t) => t.assignedTo === riderId);
  }

  updateTaskStatus(taskId: number, status: string): Task {
    const task = this.findOne(taskId);
    task.status = status;
    task.updatedAt = new Date().toISOString();
    return task;
  }
}

import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

    async findAll(userId: number, filters: any) {
    const { completed, category, search, dueDate } = filters;

    return this.prisma.task.findMany({
        where: {
        userId,

        ...(completed !== undefined && {
            completed: completed === '1',
        }),

        ...(category && { category }),

        ...(search && {
            OR: [
            { title: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
            ],
        }),

        ...(dueDate && {
            dueDate: new Date(dueDate),
        }),
        },
        orderBy: {
        createdAt: 'desc',
        },
    });
    }

  async create(userId: number, dto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
        userId,
      },
    });
  }

  async update(userId: number, taskId: number, dto: UpdateTaskDto) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task || task.userId !== userId) {
      throw new ForbiddenException('No tienes acceso a esta tarea');
    }

    return this.prisma.task.update({
      where: { id: taskId },
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
      },
    });
  }

  async remove(userId: number, taskId: number) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task || task.userId !== userId) {
      throw new ForbiddenException('No tienes acceso a esta tarea');
    }

    return this.prisma.task.delete({
      where: { id: taskId },
    });
  }

  async toggleComplete(userId: number, taskId: number) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task || task.userId !== userId) {
      throw new ForbiddenException('No tienes acceso a esta tarea');
    }

    return this.prisma.task.update({
      where: { id: taskId },
      data: {
        completed: !task.completed,
      },
    });
  }
}

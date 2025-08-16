import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Workflow } from './entities/workflow.entity';
import { CreateWorkflowDto } from './dto/create-workflow.dto';
import { UpdateWorkflowDto } from './dto/update-workflow.dto';

const PREDEFINED_ACTIVITIES = [
  { type: 'start', label: 'Start', icon: 'Play', color: 'green' },
  { type: 'task', label: 'Task', icon: 'Square', color: 'blue' },
  { type: 'approval', label: 'Approval', icon: 'CheckCircle', color: 'purple' },
  { type: 'delay', label: 'Delay', icon: 'Clock', color: 'orange' },
  { type: 'end', label: 'End', icon: 'SquareDot', color: 'red' },
] as const;

@Injectable()
export class WorkflowsService {
  constructor(
    @InjectModel(Workflow)
    private readonly workflowModel: typeof Workflow,
  ) {}

  listActivities() {
    return PREDEFINED_ACTIVITIES;
  }

  async create(dto: CreateWorkflowDto) {
    const payload = await this.workflowModel.create({
      name: dto.name,
      description: dto.description ?? null,
      graph: dto.graph,
      metadata: dto.metadata ?? null,
      status: dto.status ?? 'draft',
      version: dto.version ?? 1,
    } as any);
    return payload;
  }

  findAll() {
    return this.workflowModel.findAll({ order: [['createdAt', 'DESC']] });
  }

  async findOne(id: string) {
    const entity = await this.workflowModel.findByPk(id);
    if (!entity) throw new NotFoundException(`Workflow ${id} not found`);
    return entity;
  }

  async update(id: string, dto: UpdateWorkflowDto) {
    const entity = await this.workflowModel.findByPk(id);
    if (!entity) throw new NotFoundException(`Workflow ${id} not found`);

    if (dto.graph) entity.version = (entity.version ?? 1) + 1;

    entity.name = dto.name ?? entity.name;
    entity.description = dto.description ?? entity.description;
    entity.graph = dto.graph ?? entity.graph;
    entity.metadata = dto.metadata ?? entity.metadata;
    entity.status = (dto.status as any) ?? entity.status;

    await entity.save();
    return entity;
  }

  async remove(id: string) {
    const entity = await this.workflowModel.findByPk(id);
    if (!entity) throw new NotFoundException(`Workflow ${id} not found`);
    await entity.destroy();
    return { id, deleted: true };
  }
}



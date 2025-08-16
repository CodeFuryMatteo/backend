import { IsEnum, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { GraphDto } from './graph.dto';

export class CreateWorkflowDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @ValidateNested()
  @Type(() => GraphDto)
  graph!: GraphDto;

  @IsOptional()
  metadata?: Record<string, any>;

  @IsOptional()
  @IsEnum(['draft', 'active', 'archived'] as const)
  status?: 'draft' | 'active' | 'archived';

  @IsOptional()
  version?: number;
}



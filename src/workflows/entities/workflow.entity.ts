import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
} from 'sequelize-typescript';

// The shape for creating a Workflow (some fields optional)
export interface WorkflowCreationAttrs {
  id?: string;
  name: string;
  description?: string | null;
  graph: {
    nodes: any[];
    edges: any[];
    [k: string]: any;
  };
  metadata?: Record<string, any> | null;
  status?: WorkflowStatus;
  version?: number;
}

export type WorkflowStatus = 'draft' | 'active' | 'archived';

@Table({
  tableName: 'workflows',
  timestamps: true,
  paranoid: true,
})
export class Workflow extends Model<Workflow, WorkflowCreationAttrs> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.STRING(160),
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare description?: string | null;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
  })
  declare graph: {
    nodes: any[];
    edges: any[];
    [k: string]: any;
  };

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  declare metadata?: Record<string, any> | null;

  @Default('draft')
  @Column({
    type: DataType.ENUM('draft', 'active', 'archived'),
    allowNull: false,
  })
  declare status: WorkflowStatus;

  @Default(1)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare version: number;
}




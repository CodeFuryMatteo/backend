import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'workflows',
  timestamps: true,
})
export class Workflow extends Model<Workflow> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;  // <-- use declare here

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  description?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  status?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  createdBy?: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  declare createdAt: Date;  // <-- use declare here
}


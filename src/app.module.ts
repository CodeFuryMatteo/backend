import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule } from '@nestjs/config';

import { Workflow } from './workflows/entities/workflow.entity';
import { WorkflowsModule } from './workflows/workflows.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Allows process.env access everywhere
    }),

    SequelizeModule.forRootAsync({
  useFactory: () => {
    console.log('DB_PASS type:', typeof process.env.DB_PASS);
    console.log('DB_PASS value:', process.env.DB_PASS);
    return {
      dialect: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      models: [Workflow],
      autoLoadModels: true,
      synchronize: true,
      logging: false,
    };
  },
}),


    SequelizeModule.forFeature([Workflow]), // Inject Workflow entity to feature modules
    WorkflowsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}



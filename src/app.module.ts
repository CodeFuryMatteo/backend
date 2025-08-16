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
        console.log('DB_PASS value:', process.env.DB_PASS ? '[REDACTED]' : undefined);
        return {
          dialect: 'postgres',
          host: process.env.DB_HOST,
          port: Number(process.env.DB_PORT),
          username: process.env.DB_USER,
          password: process.env.DB_PASS,
          database: process.env.DB_NAME,
          models: [Workflow],
          autoLoadModels: true,
          synchronize: true, // for dev; switch off in prod and use migrations
          logging: false,
          dialectOptions: {
            // helps on some managed Postgres providers
            ssl:
              process.env.DB_SSL === 'true'
                ? { require: true, rejectUnauthorized: false }
                : undefined,
          },
        };
      },
    }),

    WorkflowsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}




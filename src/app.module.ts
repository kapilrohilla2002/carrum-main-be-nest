import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VehiclesModule } from './vehicles/vehicles.module';
import { DriversModule } from './drivers/drivers.module';
import { ConfigsModule } from './configs/configs.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { Config } from './configs/config.model';
import appConfig from './config/app.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [appConfig],
      isGlobal: true,
      envFilePath: '.env',
    }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const writerConfig = configService.get('writerDB');
        const readerConfig = configService.get('readerDB');

        return {
          dialect: 'mysql' as const,
          port: 3306,
          autoLoadModels: true,
          models: [Config],
          replication: {
            read: [
              {
                host: readerConfig.hostname,
                username: readerConfig.username,
                password: readerConfig.password,
                database: readerConfig.schema,
              },
            ],
            write: {
              host: writerConfig.hostname,
              username: writerConfig.username,
              password: writerConfig.password,
              database: writerConfig.schema,
            },
          },
          pool: {
            min: writerConfig.pool.min,
            max: writerConfig.pool.max,
            acquire: writerConfig.pool.acquire,
            idle: writerConfig.pool.idle,
          },
        };
      },
      inject: [ConfigService],
    }),
    ConfigsModule,
    DriversModule,
    VehiclesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

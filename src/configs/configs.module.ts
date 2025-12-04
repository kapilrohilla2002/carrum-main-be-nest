import { Module, Global } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigService } from './config.service';
import { ConfigController } from './config.controller';
import { Config } from './config.model';

@Global()
@Module({
  imports: [SequelizeModule.forFeature([Config])],
  controllers: [ConfigController],
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigsModule {}


import { TypeOrmModule } from '@nestjs/typeorm';
import { useDatabaseFactory } from './useDatabaseFactory';
import { ConfigModule, ConfigService } from '@nestjs/config';

export const DatabaseModule = TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: useDatabaseFactory,
  inject: [ConfigService],
});

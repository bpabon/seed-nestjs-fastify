import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { envs } from '../index';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: envs.db_host,
  port: envs.db_port,
  username: envs.db_username,
  password: envs.db_password,
  database: envs.db_database,
  entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
  // synchronize: envs.node_env === 'development' ? true : false, // ⚠️ solo para dev
  synchronize: false, // ⚠️ solo para dev
};

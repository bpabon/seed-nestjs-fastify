import { DataSource } from 'typeorm';
import { envs } from '../envs';
export default new DataSource({
  type: 'postgres',
  host: envs.db_host,
  port: envs.db_port,
  username: envs.db_username,
  password: envs.db_password,
  database: envs.db_database,
  entities: [
    'src/modules/**/infrastructure/persistence/**/*.entity.ts',
    // 'dist/modules/**/infrastructure/persistence/**/*.entity.js'
  ],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
  migrationsRun: false,
});

import { DataSource, DataSourceOptions } from 'typeorm';
import { envs } from '../envs';
// import { dataSourceOptions } from '../../../../config/typeorm/data-source-options'; // Ajusta esta ruta

export async function createDataSourceForSchema(
  schema: string,
): Promise<DataSource> {
  const isDev = envs.node_env !== 'production';
  const options: DataSourceOptions = {
    type: 'postgres',
    host: envs.db_host,
    port: envs.db_port,
    username: envs.db_username,
    password: envs.db_password,
    database: envs.db_database,
    schema, // 👈 se indica el schema dinámico
    migrations: ['dist/database/migrations/*.js'],
    entities: ['dist/modules/**/infrastructure/persistence/**/*.entity.js'],
  };

  const dataSource = new DataSource(options);
  await dataSource.initialize();
  return dataSource;
}

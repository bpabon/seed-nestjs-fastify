import { MigrationInterface, QueryRunner } from "typeorm";
import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';

export class DeletePrueba1760564389900 implements MigrationInterface {
    name = 'DeletePrueba1760564389900'

    public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "${(queryRunner.connection.options as PostgresConnectionOptions).schema}"."users" ("id" SERIAL NOT NULL, "first_name_one" character varying(100) NOT NULL, CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")); COMMENT ON COLUMN "${(queryRunner.connection.options as PostgresConnectionOptions).schema}"."users"."id" IS 'Llave primaria y auto incrementable'; COMMENT ON COLUMN "${(queryRunner.connection.options as PostgresConnectionOptions).schema}"."users"."first_name_one" IS 'Primer nombre del usuario'`,
    );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP TABLE "${(queryRunner.connection.options as PostgresConnectionOptions).schema}"."users"`,
    );
    }

}

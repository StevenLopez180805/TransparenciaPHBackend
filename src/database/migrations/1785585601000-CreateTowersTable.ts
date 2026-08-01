import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateTowersTable1785585601000 implements MigrationInterface {
  name = 'CreateTowersTable1785585601000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "towers_status_enum" AS ENUM('ACTIVE', 'INACTIVE')`,
    );

    await queryRunner.createTable(
      new Table({
        name: 'towers',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            default: 'uuid_generate_v4()',
          },
          { name: 'name', type: 'varchar', length: '100' },
          { name: 'description', type: 'text', isNullable: true },
          { name: 'floor_count', type: 'int', isNullable: true },
          {
            name: 'status',
            type: 'towers_status_enum',
            default: `'ACTIVE'`,
          },
          { name: 'residential_complex_id', type: 'uuid' },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'deleted_at',
            type: 'timestamp',
            isNullable: true,
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'towers',
      new TableForeignKey({
        name: 'FK_towers_residential_complex_id',
        columnNames: ['residential_complex_id'],
        referencedTableName: 'residential_complexes',
        referencedColumnNames: ['id'],
        onDelete: 'NO ACTION',
        onUpdate: 'NO ACTION',
      }),
    );

    await queryRunner.createIndex(
      'towers',
      new TableIndex({
        name: 'IDX_towers_name_residential_complex_id',
        columnNames: ['name', 'residential_complex_id'],
      }),
    );

    // Índice único parcial: evita nombres de torre duplicados dentro del
    // mismo conjunto residencial entre registros activos (no eliminados).
    await queryRunner.query(
      `CREATE UNIQUE INDEX "UQ_towers_name_residential_complex_id_not_deleted"
       ON "towers" ("name", "residential_complex_id")
       WHERE "deleted_at" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "UQ_towers_name_residential_complex_id_not_deleted"`,
    );
    await queryRunner.dropIndex(
      'towers',
      'IDX_towers_name_residential_complex_id',
    );
    await queryRunner.dropForeignKey(
      'towers',
      'FK_towers_residential_complex_id',
    );
    await queryRunner.dropTable('towers');
    await queryRunner.query(`DROP TYPE "towers_status_enum"`);
  }
}

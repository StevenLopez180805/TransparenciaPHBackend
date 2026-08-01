import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableCheck,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateApartmentsTable1785585602000 implements MigrationInterface {
  name = 'CreateApartmentsTable1785585602000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "apartments_status_enum" AS ENUM('ACTIVE', 'INACTIVE', 'UNDER_MAINTENANCE')`,
    );

    await queryRunner.createTable(
      new Table({
        name: 'apartments',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            default: 'uuid_generate_v4()',
          },
          { name: 'number', type: 'varchar', length: '20' },
          { name: 'floor', type: 'int' },
          {
            name: 'coefficient',
            type: 'decimal',
            precision: 8,
            scale: 4,
            isNullable: true,
          },
          {
            name: 'administration_fee',
            type: 'decimal',
            precision: 12,
            scale: 2,
            isNullable: true,
          },
          {
            name: 'status',
            type: 'apartments_status_enum',
            default: `'ACTIVE'`,
          },
          { name: 'tower_id', type: 'uuid' },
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
        checks: [
          new TableCheck({
            name: 'CHK_apartments_floor_min',
            expression: '"floor" >= 1',
          }),
          new TableCheck({
            name: 'CHK_apartments_coefficient_positive',
            expression: '"coefficient" IS NULL OR "coefficient" > 0',
          }),
          new TableCheck({
            name: 'CHK_apartments_administration_fee_min',
            expression:
              '"administration_fee" IS NULL OR "administration_fee" >= 0',
          }),
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'apartments',
      new TableForeignKey({
        name: 'FK_apartments_tower_id',
        columnNames: ['tower_id'],
        referencedTableName: 'towers',
        referencedColumnNames: ['id'],
        onDelete: 'NO ACTION',
        onUpdate: 'NO ACTION',
      }),
    );

    await queryRunner.createIndex(
      'apartments',
      new TableIndex({
        name: 'IDX_apartments_number_tower_id',
        columnNames: ['number', 'tower_id'],
      }),
    );

    // Índice único parcial: evita números de apartamento duplicados dentro
    // de la misma torre entre registros activos (no eliminados).
    await queryRunner.query(
      `CREATE UNIQUE INDEX "UQ_apartments_number_tower_id_not_deleted"
       ON "apartments" ("number", "tower_id")
       WHERE "deleted_at" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "UQ_apartments_number_tower_id_not_deleted"`,
    );
    await queryRunner.dropIndex('apartments', 'IDX_apartments_number_tower_id');
    await queryRunner.dropForeignKey('apartments', 'FK_apartments_tower_id');
    await queryRunner.dropTable('apartments');
    await queryRunner.query(`DROP TYPE "apartments_status_enum"`);
  }
}

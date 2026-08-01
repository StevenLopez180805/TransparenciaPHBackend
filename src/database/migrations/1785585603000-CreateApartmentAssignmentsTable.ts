import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableCheck,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateApartmentAssignmentsTable1785585603000 implements MigrationInterface {
  name = 'CreateApartmentAssignmentsTable1785585603000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "apartment_assignments_relationship_type_enum" AS ENUM('OWNER', 'TENANT', 'RESIDENT', 'OTHER')`,
    );
    await queryRunner.query(
      `CREATE TYPE "apartment_assignments_status_enum" AS ENUM('ACTIVE', 'INACTIVE', 'FINALIZED')`,
    );

    await queryRunner.createTable(
      new Table({
        name: 'apartment_assignments',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            default: 'uuid_generate_v4()',
          },
          { name: 'apartment_id', type: 'uuid' },
          { name: 'user_id', type: 'uuid' },
          {
            name: 'relationship_type',
            type: 'apartment_assignments_relationship_type_enum',
          },
          { name: 'is_primary', type: 'boolean', default: false },
          { name: 'start_date', type: 'date' },
          { name: 'end_date', type: 'date', isNullable: true },
          {
            name: 'status',
            type: 'apartment_assignments_status_enum',
            default: `'ACTIVE'`,
          },
          { name: 'notes', type: 'varchar', length: '500', isNullable: true },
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
            name: 'CHK_apartment_assignments_end_date_after_start_date',
            expression: '"end_date" IS NULL OR "end_date" > "start_date"',
          }),
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'apartment_assignments',
      new TableForeignKey({
        name: 'FK_apartment_assignments_apartment_id',
        columnNames: ['apartment_id'],
        referencedTableName: 'apartments',
        referencedColumnNames: ['id'],
        onDelete: 'NO ACTION',
        onUpdate: 'NO ACTION',
      }),
    );

    await queryRunner.createForeignKey(
      'apartment_assignments',
      new TableForeignKey({
        name: 'FK_apartment_assignments_user_id',
        columnNames: ['user_id'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'NO ACTION',
        onUpdate: 'NO ACTION',
      }),
    );

    await queryRunner.createIndex(
      'apartment_assignments',
      new TableIndex({
        name: 'IDX_apartment_assignments_apartment_id',
        columnNames: ['apartment_id'],
      }),
    );

    await queryRunner.createIndex(
      'apartment_assignments',
      new TableIndex({
        name: 'IDX_apartment_assignments_user_id',
        columnNames: ['user_id'],
      }),
    );

    // Índice único parcial: evita más de una asignación activa del mismo
    // usuario para el mismo apartamento entre registros no eliminados.
    await queryRunner.query(
      `CREATE UNIQUE INDEX "UQ_apartment_assignments_active_apartment_user"
       ON "apartment_assignments" ("apartment_id", "user_id")
       WHERE "deleted_at" IS NULL AND "status" = 'ACTIVE'`,
    );

    // Índice único parcial: solo puede existir un usuario principal activo
    // por apartamento entre registros no eliminados.
    await queryRunner.query(
      `CREATE UNIQUE INDEX "UQ_apartment_assignments_active_primary_per_apartment"
       ON "apartment_assignments" ("apartment_id")
       WHERE "deleted_at" IS NULL AND "status" = 'ACTIVE' AND "is_primary" = true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "UQ_apartment_assignments_active_primary_per_apartment"`,
    );
    await queryRunner.query(
      `DROP INDEX "UQ_apartment_assignments_active_apartment_user"`,
    );
    await queryRunner.dropIndex(
      'apartment_assignments',
      'IDX_apartment_assignments_user_id',
    );
    await queryRunner.dropIndex(
      'apartment_assignments',
      'IDX_apartment_assignments_apartment_id',
    );
    await queryRunner.dropForeignKey(
      'apartment_assignments',
      'FK_apartment_assignments_user_id',
    );
    await queryRunner.dropForeignKey(
      'apartment_assignments',
      'FK_apartment_assignments_apartment_id',
    );
    await queryRunner.dropTable('apartment_assignments');
    await queryRunner.query(`DROP TYPE "apartment_assignments_status_enum"`);
    await queryRunner.query(
      `DROP TYPE "apartment_assignments_relationship_type_enum"`,
    );
  }
}

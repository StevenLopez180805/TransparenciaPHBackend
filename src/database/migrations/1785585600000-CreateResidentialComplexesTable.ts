import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateResidentialComplexesTable1785585600000 implements MigrationInterface {
  name = 'CreateResidentialComplexesTable1785585600000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "residential_complexes_status_enum" AS ENUM('ACTIVE', 'SUSPENDED', 'TRIAL')`,
    );

    await queryRunner.createTable(
      new Table({
        name: 'residential_complexes',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            default: 'uuid_generate_v4()',
          },
          { name: 'name', type: 'varchar', length: '150' },
          { name: 'nit', type: 'varchar', length: '30', isNullable: true },
          { name: 'address', type: 'varchar', length: '255' },
          { name: 'city', type: 'varchar', length: '100' },
          { name: 'state', type: 'varchar', length: '100' },
          {
            name: 'postal_code',
            type: 'varchar',
            length: '20',
            isNullable: true,
          },
          { name: 'phone', type: 'varchar', length: '20' },
          { name: 'email', type: 'varchar', length: '150' },
          {
            name: 'logo_url',
            type: 'varchar',
            length: '255',
            isNullable: true,
          },
          { name: 'description', type: 'text', isNullable: true },
          {
            name: 'status',
            type: 'residential_complexes_status_enum',
            default: `'ACTIVE'`,
          },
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

    await queryRunner.createIndex(
      'residential_complexes',
      new TableIndex({
        name: 'IDX_residential_complexes_name_address',
        columnNames: ['name', 'address'],
      }),
    );

    // Índice único parcial: evita duplicados de nombre + dirección entre
    // registros activos (no eliminados mediante soft delete).
    await queryRunner.query(
      `CREATE UNIQUE INDEX "UQ_residential_complexes_name_address_not_deleted"
       ON "residential_complexes" ("name", "address")
       WHERE "deleted_at" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "UQ_residential_complexes_name_address_not_deleted"`,
    );
    await queryRunner.dropIndex(
      'residential_complexes',
      'IDX_residential_complexes_name_address',
    );
    await queryRunner.dropTable('residential_complexes');
    await queryRunner.query(`DROP TYPE "residential_complexes_status_enum"`);
  }
}

import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedAttrNaneForTariff1781536283969 implements MigrationInterface {
  name = 'AddedAttrNaneForTariff1781536283969';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "tariff" ADD "name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "tariff" ADD CONSTRAINT "UQ_b3980ba974e3ae6569836192678" UNIQUE ("name")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "tariff" DROP CONSTRAINT "UQ_b3980ba974e3ae6569836192678"`,
    );
    await queryRunner.query(`ALTER TABLE "tariff" DROP COLUMN "name"`);
  }
}

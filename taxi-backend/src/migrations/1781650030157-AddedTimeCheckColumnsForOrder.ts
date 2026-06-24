import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedTimeCheckColumnsForOrder1781650030157 implements MigrationInterface {
  name = 'AddedTimeCheckColumnsForOrder1781650030157';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "order" ADD "arrived_at" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "order" ADD "started_at" TIMESTAMP`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "order" DROP COLUMN "started_at"`);
    await queryRunner.query(`ALTER TABLE "order" DROP COLUMN "arrived_at"`);
  }
}

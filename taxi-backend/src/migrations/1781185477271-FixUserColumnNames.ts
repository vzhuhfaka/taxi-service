import { MigrationInterface, QueryRunner } from 'typeorm';

export class FixUserColumnNames1781185477271 implements MigrationInterface {
  name = 'FixUserColumnNames1781185477271';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" RENAME COLUMN "Name" TO "name"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" RENAME COLUMN "name" TO "Name"`,
    );
  }
}

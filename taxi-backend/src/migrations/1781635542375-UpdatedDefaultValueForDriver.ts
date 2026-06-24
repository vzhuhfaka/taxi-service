import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdatedDefaultValueForDriver1781635542375 implements MigrationInterface {
  name = 'UpdatedDefaultValueForDriver1781635542375';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "driver" ALTER COLUMN "rating" SET DEFAULT '5'`,
    );
    await queryRunner.query(
      `ALTER TABLE "driver" ALTER COLUMN "driving_exp" DROP DEFAULT`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "driver" ALTER COLUMN "driving_exp" SET DEFAULT '5'`,
    );
    await queryRunner.query(
      `ALTER TABLE "driver" ALTER COLUMN "rating" DROP DEFAULT`,
    );
  }
}

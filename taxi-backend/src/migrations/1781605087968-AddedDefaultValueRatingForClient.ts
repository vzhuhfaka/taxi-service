import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedDefaultValueRatingForClient1781605087968 implements MigrationInterface {
  name = 'AddedDefaultValueRatingForClient1781605087968';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "client" ALTER COLUMN "rating" SET DEFAULT '5'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "client" ALTER COLUMN "rating" DROP DEFAULT`,
    );
  }
}

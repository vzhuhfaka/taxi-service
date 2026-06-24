import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedUserRelationForDriver1781635290717 implements MigrationInterface {
  name = 'AddedUserRelationForDriver1781635290717';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "driver" ADD "id_user" integer`);
    await queryRunner.query(
      `ALTER TABLE "driver" ADD CONSTRAINT "UQ_3be4a3a92a855edc0a5e7fd83d9" UNIQUE ("id_user")`,
    );
    await queryRunner.query(
      `ALTER TABLE "driver" ADD CONSTRAINT "FK_3be4a3a92a855edc0a5e7fd83d9" FOREIGN KEY ("id_user") REFERENCES "user"("id_user") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "driver" DROP CONSTRAINT "FK_3be4a3a92a855edc0a5e7fd83d9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "driver" DROP CONSTRAINT "UQ_3be4a3a92a855edc0a5e7fd83d9"`,
    );
    await queryRunner.query(`ALTER TABLE "driver" DROP COLUMN "id_user"`);
  }
}

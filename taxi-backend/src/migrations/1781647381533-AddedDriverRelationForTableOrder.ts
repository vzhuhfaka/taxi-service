import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedDriverRelationForTableOrder1781647381533 implements MigrationInterface {
  name = 'AddedDriverRelationForTableOrder1781647381533';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "order" ADD "id_driver" integer`);
    await queryRunner.query(
      `ALTER TABLE "order" ADD CONSTRAINT "FK_f509f29de3965de1ac010011ba9" FOREIGN KEY ("id_driver") REFERENCES "driver"("id_driver") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "order" DROP CONSTRAINT "FK_f509f29de3965de1ac010011ba9"`,
    );
    await queryRunner.query(`ALTER TABLE "order" DROP COLUMN "id_driver"`);
  }
}

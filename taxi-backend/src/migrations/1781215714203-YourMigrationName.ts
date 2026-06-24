import { MigrationInterface, QueryRunner } from 'typeorm';

export class YourMigrationName1781215714203 implements MigrationInterface {
  name = 'YourMigrationName1781215714203';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "bank_card" ("id_bank_card" SERIAL NOT NULL, "bank_card_number" character varying(16) NOT NULL, "clientIdClient" integer, CONSTRAINT "PK_6eb9f0cfd04a30f754c869bd6c8" PRIMARY KEY ("id_bank_card"))`,
    );
    await queryRunner.query(`ALTER TABLE "client" DROP COLUMN "id_bank_card"`);
    await queryRunner.query(
      `ALTER TABLE "bank_card" ADD CONSTRAINT "FK_e05b0fc116ab3c85a410840421e" FOREIGN KEY ("clientIdClient") REFERENCES "client"("id_client") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "bank_card" DROP CONSTRAINT "FK_e05b0fc116ab3c85a410840421e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "client" ADD "id_bank_card" character varying NOT NULL`,
    );
    await queryRunner.query(`DROP TABLE "bank_card"`);
  }
}

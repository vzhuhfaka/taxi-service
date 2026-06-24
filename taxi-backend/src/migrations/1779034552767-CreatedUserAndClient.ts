import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatedUserAndClient1779034552767 implements MigrationInterface {
  name = 'CreatedUserAndClient1779034552767';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "user" ("id_user" SERIAL NOT NULL, "password" character varying NOT NULL, "email" character varying NOT NULL, "phone_number" character varying(20) NOT NULL, "Name" character varying(100) NOT NULL, CONSTRAINT "PK_9664961c0264d34a3cf82b11700" PRIMARY KEY ("id_user"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "client" ("id_client" SERIAL NOT NULL, "id_bank_card" character varying NOT NULL, "rating" integer NOT NULL, "pay_method" character varying NOT NULL, "id_user" integer, CONSTRAINT "REL_b6b7217358a5d4f1bf1f4a331d" UNIQUE ("id_user"), CONSTRAINT "PK_83f4571a0e37e3822fff36d6b8a" PRIMARY KEY ("id_client"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "client" ADD CONSTRAINT "FK_b6b7217358a5d4f1bf1f4a331d0" FOREIGN KEY ("id_user") REFERENCES "user"("id_user") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "client" DROP CONSTRAINT "FK_b6b7217358a5d4f1bf1f4a331d0"`,
    );
    await queryRunner.query(`DROP TABLE "client"`);
    await queryRunner.query(`DROP TABLE "user"`);
  }
}

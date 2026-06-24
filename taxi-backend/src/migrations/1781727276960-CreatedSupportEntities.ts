import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatedSupportEntities1781727276960 implements MigrationInterface {
  name = 'CreatedSupportEntities1781727276960';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "support_message" ("id_message" SERIAL NOT NULL, "text" text NOT NULL, "sender_type" character varying(20) NOT NULL, "sender_id" integer NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "id_ticket" integer, CONSTRAINT "PK_bdca437df59f80b2117a8965e42" PRIMARY KEY ("id_message"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "support_ticket" ("id_ticket" SERIAL NOT NULL, "text" character varying(255) NOT NULL, "status" character varying(50) NOT NULL DEFAULT 'pending', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "id_client" integer, "id_dispatcher" integer, "id_order" integer, CONSTRAINT "PK_ef0f9ff15a2cae7bd6116fa76cb" PRIMARY KEY ("id_ticket"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_message" ADD CONSTRAINT "FK_2c79630583311da7a2ac5ea56b1" FOREIGN KEY ("id_ticket") REFERENCES "support_ticket"("id_ticket") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_ticket" ADD CONSTRAINT "FK_46f425d6372892883fdb443bfea" FOREIGN KEY ("id_client") REFERENCES "client"("id_client") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_ticket" ADD CONSTRAINT "FK_62a4d37c019e0d68f01d6045415" FOREIGN KEY ("id_dispatcher") REFERENCES "dispatcher"("id_dispatcher") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_ticket" ADD CONSTRAINT "FK_e7cee17479fe29cc203580d8c74" FOREIGN KEY ("id_order") REFERENCES "order"("id_order") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "support_ticket" DROP CONSTRAINT "FK_e7cee17479fe29cc203580d8c74"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_ticket" DROP CONSTRAINT "FK_62a4d37c019e0d68f01d6045415"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_ticket" DROP CONSTRAINT "FK_46f425d6372892883fdb443bfea"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_message" DROP CONSTRAINT "FK_2c79630583311da7a2ac5ea56b1"`,
    );
    await queryRunner.query(`DROP TABLE "support_ticket"`);
    await queryRunner.query(`DROP TABLE "support_message"`);
  }
}

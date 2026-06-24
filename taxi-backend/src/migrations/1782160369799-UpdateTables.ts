import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateTables1782160369799 implements MigrationInterface {
    name = 'UpdateTables1782160369799'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "driver_review" ("id_driver_review" SERIAL NOT NULL, "rating" integer NOT NULL, "comment" text NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "id_order" integer, CONSTRAINT "REL_3130afeef2d7b02ecedd2cfdd0" UNIQUE ("id_order"), CONSTRAINT "PK_1da663b9a880ef01a169a72e8b9" PRIMARY KEY ("id_driver_review"))`);
        await queryRunner.query(`ALTER TABLE "driver_review" ADD CONSTRAINT "FK_3130afeef2d7b02ecedd2cfdd01" FOREIGN KEY ("id_order") REFERENCES "order"("id_order") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "driver_review" DROP CONSTRAINT "FK_3130afeef2d7b02ecedd2cfdd01"`);
        await queryRunner.query(`DROP TABLE "driver_review"`);
    }

}

import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatedClientReview1782153137780 implements MigrationInterface {
    name = 'CreatedClientReview1782153137780'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "client_review" ("id_client_review" SERIAL NOT NULL, "rating" integer NOT NULL, "comment" text NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "id_order" integer, CONSTRAINT "REL_b28e9b7517de3068541eb100a5" UNIQUE ("id_order"), CONSTRAINT "PK_7db0a5deeca219494d2db9a00d3" PRIMARY KEY ("id_client_review"))`);
        await queryRunner.query(`ALTER TABLE "client_review" ADD CONSTRAINT "FK_b28e9b7517de3068541eb100a50" FOREIGN KEY ("id_order") REFERENCES "order"("id_order") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "client_review" DROP CONSTRAINT "FK_b28e9b7517de3068541eb100a50"`);
        await queryRunner.query(`DROP TABLE "client_review"`);
    }

}

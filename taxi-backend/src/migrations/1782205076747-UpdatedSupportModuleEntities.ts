import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatedSupportModuleEntities1782205076747 implements MigrationInterface {
    name = 'UpdatedSupportModuleEntities1782205076747'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "support_ticket" RENAME COLUMN "text" TO "description"`);
        await queryRunner.query(`ALTER TABLE "support_message" DROP COLUMN "sender_id"`);
        await queryRunner.query(`ALTER TABLE "support_message" DROP COLUMN "sender_type"`);
        await queryRunner.query(`ALTER TABLE "support_message" ADD "is_read" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "support_message" ADD "id_user" integer`);
        await queryRunner.query(`ALTER TABLE "support_message" ADD CONSTRAINT "FK_07973b4155a6d70a9ff40233019" FOREIGN KEY ("id_user") REFERENCES "user"("id_user") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "support_message" DROP CONSTRAINT "FK_07973b4155a6d70a9ff40233019"`);
        await queryRunner.query(`ALTER TABLE "support_message" DROP COLUMN "id_user"`);
        await queryRunner.query(`ALTER TABLE "support_message" DROP COLUMN "is_read"`);
        await queryRunner.query(`ALTER TABLE "support_message" ADD "sender_type" character varying(20) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "support_message" ADD "sender_id" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "support_ticket" RENAME COLUMN "description" TO "text"`);
    }

}

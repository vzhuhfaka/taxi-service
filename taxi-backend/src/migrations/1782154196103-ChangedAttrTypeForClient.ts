import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangedAttrTypeForClient1782154196103 implements MigrationInterface {
    name = 'ChangedAttrTypeForClient1782154196103'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "client" DROP COLUMN "rating"`);
        await queryRunner.query(`ALTER TABLE "client" ADD "rating" numeric(3,2) NOT NULL DEFAULT '5'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "client" DROP COLUMN "rating"`);
        await queryRunner.query(`ALTER TABLE "client" ADD "rating" integer NOT NULL DEFAULT '5'`);
    }

}

import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedAttrStatusForDispatcher1782247664058 implements MigrationInterface {
    name = 'AddedAttrStatusForDispatcher1782247664058'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "dispatcher" ADD "status" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "dispatcher" DROP COLUMN "status"`);
    }

}

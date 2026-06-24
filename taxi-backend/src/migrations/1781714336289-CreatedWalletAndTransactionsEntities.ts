import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatedWalletAndTransactionsEntities1781714336289 implements MigrationInterface {
  name = 'CreatedWalletAndTransactionsEntities1781714336289';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "transaction_" ("id_transaction" SERIAL NOT NULL, "type" character varying NOT NULL, "amount" numeric(10,2) NOT NULL, "description" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "id_wallet" integer, CONSTRAINT "PK_3eae5cb20a274e66f6fefccb79f" PRIMARY KEY ("id_transaction"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "wallet" ("id_wallet" SERIAL NOT NULL, "balance" numeric(10,2) NOT NULL DEFAULT '0', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "id_driver" integer, CONSTRAINT "REL_80153a312c63fc6bfc7853624c" UNIQUE ("id_driver"), CONSTRAINT "PK_e1faf1a2071e19335595cfbad1e" PRIMARY KEY ("id_wallet"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "transaction_" ADD CONSTRAINT "FK_4ca99af935c21c1ce0df152b6bf" FOREIGN KEY ("id_wallet") REFERENCES "wallet"("id_wallet") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "wallet" ADD CONSTRAINT "FK_80153a312c63fc6bfc7853624c1" FOREIGN KEY ("id_driver") REFERENCES "driver"("id_driver") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "wallet" DROP CONSTRAINT "FK_80153a312c63fc6bfc7853624c1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "transaction_" DROP CONSTRAINT "FK_4ca99af935c21c1ce0df152b6bf"`,
    );
    await queryRunner.query(`DROP TABLE "wallet"`);
    await queryRunner.query(`DROP TABLE "transaction_"`);
  }
}

import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedShakeCasesForTables1781465681635 implements MigrationInterface {
  name = 'AddedShakeCasesForTables1781465681635';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "user" ("id_user" SERIAL NOT NULL, "password" character varying NOT NULL, "email" character varying NOT NULL, "phone_number" character varying(20) NOT NULL, "name" character varying(100) NOT NULL, CONSTRAINT "PK_9664961c0264d34a3cf82b11700" PRIMARY KEY ("id_user"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "dispatcher" ("id_dispatcher" SERIAL NOT NULL, "id_user" integer, CONSTRAINT "REL_f5573854004b28cf5fbcda9ef8" UNIQUE ("id_user"), CONSTRAINT "PK_90ffd5d5b7b0247b14dcb371550" PRIMARY KEY ("id_dispatcher"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "bank_card" ("id_bank_card" SERIAL NOT NULL, "bank_card_number" character varying(16) NOT NULL, "id_client" integer, CONSTRAINT "PK_6eb9f0cfd04a30f754c869bd6c8" PRIMARY KEY ("id_bank_card"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "client" ("id_client" SERIAL NOT NULL, "rating" integer NOT NULL, "pay_method" character varying NOT NULL, "id_user" integer, CONSTRAINT "REL_b6b7217358a5d4f1bf1f4a331d" UNIQUE ("id_user"), CONSTRAINT "PK_83f4571a0e37e3822fff36d6b8a" PRIMARY KEY ("id_client"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "message" ("id_message" SERIAL NOT NULL, "id_client" integer, "id_dispatcher" integer, CONSTRAINT "PK_0bd32177fd414164100da928d77" PRIMARY KEY ("id_message"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "car_type" ("idCarType" SERIAL NOT NULL, "mark" character varying NOT NULL, "model" character varying NOT NULL, "yearRelease" integer NOT NULL, CONSTRAINT "PK_7f39edfb34909f96bc678333f64" PRIMARY KEY ("idCarType"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "car" ("id_car" SERIAL NOT NULL, "color" character varying NOT NULL, "license_plate" character varying NOT NULL, "car_status" character varying NOT NULL, "id_driver" integer, "id_car_type" integer, CONSTRAINT "PK_ede50d24e10da9e8e3e762555fd" PRIMARY KEY ("id_car"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "driver" ("id_driver" SERIAL NOT NULL, "rating" integer NOT NULL, "driving_exp" character varying NOT NULL, "driver_status" character varying NOT NULL, CONSTRAINT "PK_e0244a284b77a809c3d0b0a2412" PRIMARY KEY ("id_driver"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "tariff" ("id_tariff" SERIAL NOT NULL, "fine_coef" numeric(6,4) NOT NULL, "price_coef" numeric(6,4) NOT NULL, "car_class" character varying NOT NULL, "price_per_km" numeric(8,3) NOT NULL, CONSTRAINT "PK_9beafaa0a6a553be6131be68e50" PRIMARY KEY ("id_tariff"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "order" ("id_order" SERIAL NOT NULL, "created_by" character varying NOT NULL, "distance" numeric(6,2) NOT NULL, "car_status" character varying NOT NULL, "base_price" numeric(10,2) NOT NULL, "final_price" numeric(10,2) NOT NULL, "waiting_fine" numeric(10,2) NOT NULL DEFAULT '0', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "completed_at" TIMESTAMP, "departure_point" character varying NOT NULL, "destination_point" character varying NOT NULL, "status" character varying NOT NULL, "id_tariff" integer, "id_client" integer, CONSTRAINT "PK_0b12b5d083c02c82edcdee13f75" PRIMARY KEY ("id_order"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "geoposition" ("id_geoposition" SERIAL NOT NULL, "latitude" numeric(10,8) NOT NULL, "longitude" numeric(11,8) NOT NULL, "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "id_car" integer, CONSTRAINT "PK_20d6d80fe66bc697bca8758571d" PRIMARY KEY ("id_geoposition"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_9d33554d4ff00194ba759b28b3" ON "geoposition" ("id_car") `,
    );
    await queryRunner.query(
      `ALTER TABLE "dispatcher" ADD CONSTRAINT "FK_f5573854004b28cf5fbcda9ef8a" FOREIGN KEY ("id_user") REFERENCES "user"("id_user") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bank_card" ADD CONSTRAINT "FK_8df86f8f526eb1dfe45900d4696" FOREIGN KEY ("id_client") REFERENCES "client"("id_client") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "client" ADD CONSTRAINT "FK_b6b7217358a5d4f1bf1f4a331d0" FOREIGN KEY ("id_user") REFERENCES "user"("id_user") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD CONSTRAINT "FK_fe040ea2b3e02e141b78745a116" FOREIGN KEY ("id_client") REFERENCES "client"("id_client") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" ADD CONSTRAINT "FK_014a0ff0535656437aac6ad8ca8" FOREIGN KEY ("id_dispatcher") REFERENCES "dispatcher"("id_dispatcher") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car" ADD CONSTRAINT "FK_1e722d0c578c0acce0ea10b513b" FOREIGN KEY ("id_driver") REFERENCES "driver"("id_driver") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car" ADD CONSTRAINT "FK_63882491f3731da1b741a2b7cbc" FOREIGN KEY ("id_car_type") REFERENCES "car_type"("idCarType") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "order" ADD CONSTRAINT "FK_7dbdeeeef9f11f06f9e292ad293" FOREIGN KEY ("id_tariff") REFERENCES "tariff"("id_tariff") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "order" ADD CONSTRAINT "FK_01cdd2905ae08d8fcaf8e1b7465" FOREIGN KEY ("id_client") REFERENCES "client"("id_client") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "geoposition" ADD CONSTRAINT "FK_9d33554d4ff00194ba759b28b32" FOREIGN KEY ("id_car") REFERENCES "car"("id_car") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "geoposition" DROP CONSTRAINT "FK_9d33554d4ff00194ba759b28b32"`,
    );
    await queryRunner.query(
      `ALTER TABLE "order" DROP CONSTRAINT "FK_01cdd2905ae08d8fcaf8e1b7465"`,
    );
    await queryRunner.query(
      `ALTER TABLE "order" DROP CONSTRAINT "FK_7dbdeeeef9f11f06f9e292ad293"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car" DROP CONSTRAINT "FK_63882491f3731da1b741a2b7cbc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car" DROP CONSTRAINT "FK_1e722d0c578c0acce0ea10b513b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" DROP CONSTRAINT "FK_014a0ff0535656437aac6ad8ca8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "message" DROP CONSTRAINT "FK_fe040ea2b3e02e141b78745a116"`,
    );
    await queryRunner.query(
      `ALTER TABLE "client" DROP CONSTRAINT "FK_b6b7217358a5d4f1bf1f4a331d0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bank_card" DROP CONSTRAINT "FK_8df86f8f526eb1dfe45900d4696"`,
    );
    await queryRunner.query(
      `ALTER TABLE "dispatcher" DROP CONSTRAINT "FK_f5573854004b28cf5fbcda9ef8a"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_9d33554d4ff00194ba759b28b3"`,
    );
    await queryRunner.query(`DROP TABLE "geoposition"`);
    await queryRunner.query(`DROP TABLE "order"`);
    await queryRunner.query(`DROP TABLE "tariff"`);
    await queryRunner.query(`DROP TABLE "driver"`);
    await queryRunner.query(`DROP TABLE "car"`);
    await queryRunner.query(`DROP TABLE "car_type"`);
    await queryRunner.query(`DROP TABLE "message"`);
    await queryRunner.query(`DROP TABLE "client"`);
    await queryRunner.query(`DROP TABLE "bank_card"`);
    await queryRunner.query(`DROP TABLE "dispatcher"`);
    await queryRunner.query(`DROP TABLE "user"`);
  }
}

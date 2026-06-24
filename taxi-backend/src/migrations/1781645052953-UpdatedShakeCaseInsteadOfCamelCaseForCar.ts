import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdatedShakeCaseInsteadOfCamelCaseForCar1781645052953 implements MigrationInterface {
  name = 'UpdatedShakeCaseInsteadOfCamelCaseForCar1781645052953';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "car_type" ("id_car_type" SERIAL NOT NULL, "mark" character varying NOT NULL, "model" character varying NOT NULL, "year_release" integer NOT NULL, CONSTRAINT "PK_748209c1917256cdebc92254c36" PRIMARY KEY ("id_car_type"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "car" ("id_car" SERIAL NOT NULL, "color" character varying NOT NULL, "license_plate" character varying NOT NULL, "car_status" character varying NOT NULL, "id_driver" integer, "id_car_type" integer, CONSTRAINT "PK_ede50d24e10da9e8e3e762555fd" PRIMARY KEY ("id_car"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "geoposition" ("id_geoposition" SERIAL NOT NULL, "latitude" numeric(10,8) NOT NULL, "longitude" numeric(11,8) NOT NULL, "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "id_car" integer, CONSTRAINT "PK_20d6d80fe66bc697bca8758571d" PRIMARY KEY ("id_geoposition"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_9d33554d4ff00194ba759b28b3" ON "geoposition" ("id_car") `,
    );
    await queryRunner.query(
      `ALTER TABLE "car" ADD CONSTRAINT "FK_1e722d0c578c0acce0ea10b513b" FOREIGN KEY ("id_driver") REFERENCES "driver"("id_driver") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car" ADD CONSTRAINT "FK_63882491f3731da1b741a2b7cbc" FOREIGN KEY ("id_car_type") REFERENCES "car_type"("id_car_type") ON DELETE NO ACTION ON UPDATE NO ACTION`,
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
      `ALTER TABLE "car" DROP CONSTRAINT "FK_63882491f3731da1b741a2b7cbc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car" DROP CONSTRAINT "FK_1e722d0c578c0acce0ea10b513b"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_9d33554d4ff00194ba759b28b3"`,
    );
    await queryRunner.query(`DROP TABLE "geoposition"`);
    await queryRunner.query(`DROP TABLE "car"`);
    await queryRunner.query(`DROP TABLE "car_type"`);
  }
}

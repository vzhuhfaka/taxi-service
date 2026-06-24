import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateWaitingFineTrigger1719000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
CREATE OR REPLACE FUNCTION calculate_waiting_fine_trigger()
RETURNS TRIGGER AS $$
DECLARE
    waiting_minutes INT;
    extra_minutes INT;
    fine_amount DECIMAL(10, 2) := 0.00;
BEGIN
    IF (NEW.started_at IS NOT NULL AND OLD.started_at IS NULL)
        AND NEW.arrived_at IS NOT NULL THEN
        
        -- Считаем разницу в минутах
        waiting_minutes := CEIL(EXTRACT(EPOCH FROM (NEW.started_at - NEW.arrived_at)) / 60);

        -- Если простой больше 3 минут, начисляем штраф
        IF waiting_minutes > 3 THEN
            extra_minutes := waiting_minutes - 3;
            fine_amount := extra_minutes * 10.00;
        END IF;

        NEW.waiting_fine := fine_amount;
        NEW.final_price := NEW.base_price + fine_amount;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;
        `);

    await queryRunner.query(`
CREATE TRIGGER trg_calculate_order_fine
BEFORE UPDATE ON "order"
FOR EACH ROW
EXECUTE FUNCTION calculate_waiting_fine_trigger();
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TRIGGER IF EXISTS trg_calculate_order_fine ON "order";
        `);

    await queryRunner.query(`
            DROP FUNCTION IF EXISTS calculate_waiting_fine_trigger();
        `);
  }
}

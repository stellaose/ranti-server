import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUserBilling1798397807326 implements MigrationInterface {
  name = "CreateUserBilling1798397807326";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."billing_info_payment_status_enum" AS ENUM('success', 'failed', 'pending')`,
    );
    await queryRunner.query(
      `CREATE TABLE "billing_info" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "billing_id" character varying NOT NULL, "payment_status" "public"."billing_info_payment_status_enum" NOT NULL, "amount" integer NOT NULL, "currency" character varying(3) NOT NULL, "paid_at" TIMESTAMP WITH TIME ZONE, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "user_id" character varying NOT NULL, CONSTRAINT "UQ_a350e1191e6f1107bbbc9fa91f1" UNIQUE ("billing_id"), CONSTRAINT "PK_034fbc2aebb8dfc9eb28254f241" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "card_info" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "provider" character varying NOT NULL, "payment_token" character varying NOT NULL, "provider_customer_id" character varying, "brand" character varying NOT NULL, "last4" character varying(4) NOT NULL, "exp_month" smallint NOT NULL, "exp_year" smallint NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "user_id" character varying NOT NULL, CONSTRAINT "REL_1337a866b004c0eaeef43fdae6" UNIQUE ("user_id"), CONSTRAINT "PK_397cff7f73e4fe8d3032abc7e3d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."auth_status_enum" AS ENUM('active', 'blacklisted', 'deactivated', 'inactive')`,
    );
    await queryRunner.query(
      `CREATE TABLE "auth" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "user_id" character varying NOT NULL, "first_name" character varying NOT NULL, "last_name" character varying NOT NULL, "email" character varying NOT NULL, "phone_number" character varying NOT NULL, "password" character varying NOT NULL, "status" "public"."auth_status_enum" NOT NULL DEFAULT 'active', "is_verified_email" boolean NOT NULL DEFAULT false, "is_verified_phone" boolean NOT NULL DEFAULT false, "is_forgot_password" boolean NOT NULL DEFAULT false, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "next_billing_date" TIMESTAMP WITH TIME ZONE, "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), CONSTRAINT "UQ_9922406dc7d70e20423aeffadf3" UNIQUE ("user_id"), CONSTRAINT "UQ_b54f616411ef3824f6a5c06ea46" UNIQUE ("email"), CONSTRAINT "UQ_013ebd35a4410a1b79111495f97" UNIQUE ("phone_number"), CONSTRAINT "PK_7e416cf6172bc5aec04244f6459" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "billing_info" ADD CONSTRAINT "FK_5fd5fe718d1a22bfab1d04a2c6d" FOREIGN KEY ("user_id") REFERENCES "auth"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "card_info" ADD CONSTRAINT "FK_1337a866b004c0eaeef43fdae6e" FOREIGN KEY ("user_id") REFERENCES "auth"("user_id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "card_info" DROP CONSTRAINT "FK_1337a866b004c0eaeef43fdae6e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "billing_info" DROP CONSTRAINT "FK_5fd5fe718d1a22bfab1d04a2c6d"`,
    );
    await queryRunner.query(`DROP TABLE "auth"`);
    await queryRunner.query(`DROP TYPE "public"."auth_status_enum"`);
    await queryRunner.query(`DROP TABLE "card_info"`);
    await queryRunner.query(`DROP TABLE "billing_info"`);
    await queryRunner.query(
      `DROP TYPE "public"."billing_info_payment_status_enum"`,
    );
  }
}

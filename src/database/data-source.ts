import "reflect-metadata";
import { join } from "node:path";
import { DataSource } from "typeorm";
import { AuthEntity } from "../users/entities/auth.entity.ts";
import { BillingEntity } from "../users/entities/billing.entity.ts";
import { CardEntity } from "../users/entities/card.entity.ts";

//? Used by the TypeORM CLI only; the app configures its own connection.
export default new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  entities: [AuthEntity, BillingEntity, CardEntity],
  migrations: [join(import.meta.dirname, "migrations", "*.js")],
});

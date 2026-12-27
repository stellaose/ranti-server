import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthEntity } from "./entities/auth.entity.ts";
import { BillingEntity } from "./entities/billing.entity.ts";
import { CardEntity } from "./entities/card.entity.ts";
import { AuthModule } from './auth/auth.module.ts';

@Module({
  imports: [TypeOrmModule.forFeature([AuthEntity, BillingEntity, CardEntity]), AuthModule],
})
export class UsersModule {}

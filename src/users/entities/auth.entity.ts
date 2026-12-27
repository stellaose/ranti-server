import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from "typeorm";
import { AuthStatus } from "../type/auth.ts";
import { BillingEntity } from "./billing.entity.ts";
import { CardEntity } from "./card.entity.ts";

@Entity("auth")
export class AuthEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({
    name: "user_id",
    unique: true,
  })
  userId: string;

  @Column({
    name: "first_name",
  })
  firstname: string;

  @Column({
    name: "last_name",
  })
  lastname: string;

  @Column({
    unique: true,
  })
  email: string;

  @Column({
    name: "phone_number",
    unique: true,
  })
  phoneNumber: string;

  @Column({
    name: "password",
    select: false,
  })
  password: string;

  @Column({
    name: "status",
    type: "enum",
    enum: AuthStatus,
    default: AuthStatus.ACTIVE,
  })
  status: AuthStatus;

  @Column({
    name: "is_verified_email",
    default: false,
  })
  isVerifiedEmail: boolean;

  @Column({
    name: "is_verified_phone",
    default: false,
  })
  isVerifiedPhone: boolean;

  @Column({
    name: "is_forgot_password",
    default: false,
  })
  isForgotPassword: boolean;

  @OneToOne(() => CardEntity, (card) => card.user)
  cardInfo: Relation<CardEntity> | null;

  @OneToMany(() => BillingEntity, (billing) => billing.user)
  payments: Relation<BillingEntity[]>;

  @CreateDateColumn({
    name: "created_at",
    type: "timestamptz",
  })
  createdAt: Date;

  @Column({
    name: "next_billing_date",
    nullable: true,
    type: "timestamptz",
  })
  nextBillingDate: Date | null;

  @UpdateDateColumn({
    name: "updated_at",
    nullable: true,
    type: "timestamptz",
  })
  updatedAt: Date;
}

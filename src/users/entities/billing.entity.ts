import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from "typeorm";
import { AuthEntity } from "./auth.entity.ts";
import { BillingStatus } from "../type/billing.ts";

@Entity("billing_info")
export class BillingEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => AuthEntity, (auth) => auth.payments, { nullable: false })
  @JoinColumn({
    name: "user_id",
    referencedColumnName: "userId",
  })
  user: Relation<AuthEntity>;

  @Column({
    name: "billing_id",
    unique: true,
  })
  billingId: string;

  @Column({
    name: "payment_status",
    type: "enum",
    enum: BillingStatus,
  })
  billingStatus: BillingStatus;

  // Amount in the currency's smallest unit (e.g. cents or kobo).
  @Column({
    type: "integer",
  })
  amount: number;

  @Column({
    type: "varchar",
    length: 3,
  })
  currency: string;

  @Column({
    name: "paid_at",
    type: "timestamptz",
    nullable: true,
  })
  paidAt: Date | null;

  @CreateDateColumn({
    name: "created_at",
    type: "timestamptz",
  })
  createdAt: Date;
}

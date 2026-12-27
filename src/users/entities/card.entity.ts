import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from "typeorm";
import { AuthEntity } from "./auth.entity.ts";

@Entity("card_info")
export class CardEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @OneToOne(() => AuthEntity, (auth) => auth.cardInfo, {
    nullable: false,
    onDelete: "CASCADE",
  })
  @JoinColumn({
    name: "user_id",
    referencedColumnName: "userId",
  })
  user: Relation<AuthEntity>;

  @Column()
  provider: string;

  
  @Column({
    name: "payment_token",
    select: false,
  })
  paymentToken: string;

  @Column({
    name: "provider_customer_id",
    type: "varchar",
    nullable: true,
  })
  providerCustomerId: string | null;

  @Column()
  brand: string;

  @Column({
    type: "varchar",
    length: 4,
  })
  last4: string;

  @Column({
    name: "exp_month",
    type: "smallint",
  })
  expMonth: number;

  @Column({
    name: "exp_year",
    type: "smallint",
  })
  expYear: number;

  @CreateDateColumn({
    name: "created_at",
    type: "timestamptz",
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: "updated_at",
    type: "timestamptz",
  })
  updatedAt: Date;
}

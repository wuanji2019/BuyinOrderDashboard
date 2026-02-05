import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('order')
export class Order {
  @PrimaryColumn({ generated: 'uuid' })
  id: string;

  @Column()
  userName: string;

  @Column({ unique: true })
  orderId: string;

  @Column()
  productId: string;

  @Column()
  productName: string;

  @Column({ type: 'float' })
  productPrice: number;

  @Column({ type: 'float' })
  orderAmount: number;

  @Column({ type: 'float', default: 0 })
  commission: number;

  @Column({ type: 'date' })
  orderDate: Date;

  @Column()
  orderStatus: string;

  @Column({ nullable: true })
  source?: string;

  @Column({ nullable: true })
  sourceId?: string;

  @Column({ nullable: true })
  videoId?: string;

  // 新增字段 - 从插件原始数据映射

  @Column({ nullable: true })
  productDetail?: string;

  @Column({ type: 'float', default: 0 })
  commissionRate: number;

  @Column({ type: 'float', default: 0 })
  estimatedCommission: number;

  @Column({ type: 'float', default: 0 })
  realCommission: number;

  @Column({ nullable: true })
  payTime: Date;

  @Column({ nullable: true })
  confirmTime?: Date;

  @Column({ nullable: true })
  settleTime?: Date;

  @Column({ type: 'int', default: 0 })
  promotionSource: number;

  @Column({ type: 'float', default: 0 })
  userProfitRatio: number;

  @Column({ type: 'float', default: 0 })
  platformServiceFee: number;

  @Column({ nullable: true })
  accountType?: string;

  @Column({ type: 'float', default: 0 })
  totalCommission: number;

  @Column({ type: 'float', default: 0 })
  estimatedUserCommission: number;

  @Column({ type: 'float', default: 0 })
  estimatedInstCommission: number;

  @Column({ type: 'float', default: 0 })
  settleUserCommission: number;

  @Column({ type: 'float', default: 0 })
  settleInstCommission: number;

  @Column({ nullable: true })
  isHaitao?: boolean;

  @Column({ nullable: true })
  stageOrder?: boolean;

  @Column({ nullable: true })
  stageOnePayTime?: Date;

  @Column({ nullable: true })
  stageTwoPayTime?: Date;

  @Column({ type: 'float', default: 0 })
  stageOnePayMoney: number;

  @Column({ nullable: true })
  buyAtEase?: boolean;

  @Column({ nullable: true })
  shopId?: string;

  @Column({ nullable: true })
  shopName?: string;

  @Column({ nullable: true })
  commissionInvoice?: boolean;

  @Column({ nullable: true })
  isSteppedPlan?: boolean;

  @Column({ nullable: true })
  thresholdOrderCount?: number;

  @Column({ nullable: true })
  steppedRatio?: number;

  @Column({ type: 'float', default: 0 })
  estimatedUserSteppedCommission: number;

  @Column({ type: 'float', default: 0 })
  estimatedInstSteppedCommission: number;

  @Column({ type: 'float', default: 0 })
  settleUserSteppedCommission: number;

  @Column({ type: 'float', default: 0 })
  settleInstSteppedCommission: number;

  @Column({ nullable: true })
  estimatedSettleTime?: string;

  @Column({ nullable: true })
  multiSettled?: boolean;

  @Column({ nullable: true })
  unsettledEvent?: string;

  @Column({ type: 'float', default: 0 })
  settleTechServiceFee: number;

  @Column({ nullable: true })
  buyerAppId?: string;

  @Column({ type: 'float', default: 0 })
  frozenRate: number;

  @Column({ nullable: true })
  unsettledCode?: string;

  @Column({ nullable: true })
  contentType?: string;

  @Column({ nullable: true })
  mediaTypeGroupName?: string;

  @Column({ type: 'int', default: 0 })
  cosRatioType: number;

  @Column({ nullable: true })
  hasBonusRatio?: boolean;

  @Column({ type: 'int', default: 0 })
  instantRetailBizType: number;

  @Column({ nullable: true })
  cosRatioTypeName?: string;

  @Column({ nullable: true })
  expired?: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('video')
export class Video {
  @PrimaryColumn({ generated: 'uuid' })
  id: string;

  @Column()
  userId: string;

  @Column()
  userName: string;

  @Column({ unique: true })
  videoId: string;

  @Column()
  videoTitle: string;

  @Column({ type: 'int', default: 0 })
  playDuration: number;

  @Column({ type: 'int', default: 0 })
  playCount: number;

  @Column({ type: 'float', default: 0 })
  completeRate: number;

  @Column({ type: 'date' })
  playDate: Date;

  @Column('simple-array', { nullable: true })
  tags?: string[];

  // 新增字段 - 从插件原始数据映射

  @Column({ nullable: true })
  playUrl?: string;

  @Column({ nullable: true })
  previewPic?: string;

  @Column({ type: 'int', default: 0 })
  likeSum: number;

  @Column({ type: 'int', default: 0 })
  commentSum: number;

  @Column({ type: 'int', default: 0 })
  reshareSum: number;

  @Column({ type: 'int', default: 0 })
  promotionSum: number;

  @Column({ type: 'float', default: 0 })
  gpm: number;

  @Column({ type: 'float', default: 0 })
  gpmHigh: number;

  @Column({ type: 'float', default: 0 })
  gpmLow: number;

  @Column({ type: 'int', default: 0 })
  gpmStatus: number;

  @Column({ type: 'int', default: 0 })
  saleHigh: number;

  @Column({ type: 'int', default: 0 })
  saleLow: number;

  @Column({ type: 'int', default: 0 })
  saleStatus: number;

  @Column({ type: 'int', default: 0 })
  liveSale: number;

  @Column({ nullable: true })
  contentUrl?: string;

  @Column({ nullable: true })
  exhibitTraffic?: boolean;

  @Column({ nullable: true })
  withProduct?: boolean;

  @Column({ nullable: true })
  canVisit?: boolean;

  @Column({ nullable: true })
  trafficSummary?: string;

  @Column({ nullable: true })
  recommendNum?: string;

  @Column({ nullable: true })
  recommendRate?: string;

  @Column({ type: 'json', nullable: true })
  relatedProducts?: any;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Ticket } from './ticket.model';
import { User } from './user.model';

@Entity('payments')
export class Payment {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Ticket)
    ticket!: Ticket;

    @Column({ type: 'enum', enum: ['QR', 'CASH'] })
    method!: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    voucherUrl!: string;

    @Column({ type: 'enum', enum: ['PENDING', 'VERIFIED', 'REJECTED'], default: 'PENDING' })
    status!: string;

    @ManyToOne(() => User, { nullable: true })
    verifiedBy!: User;

    @CreateDateColumn()
    createdAt!: Date;
}

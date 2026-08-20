import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Event } from './event.model';
import { User } from './user.model';
import { Section } from './section.model';

@Entity('tickets')
export class Ticket {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Event)
    event!: Event;

    @ManyToOne(() => User)
    user!: User;

    @ManyToOne(() => Section)
    section!: Section;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    price!: number;

    @Column({ type: 'enum', enum: ['RESERVED', 'PAID', 'VERIFIED'], default: 'RESERVED' })
    status!: string;

    @CreateDateColumn()
    createdAt!: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Theater } from './theater.model';
import { User } from './user.model';

@Entity('events')
export class Event {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    title!: string;

    @Column({ type: 'text' })
    description!: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    category!: string;

    @Column({ type: 'date' })
    date!: Date;

    @Column({ type: 'time' })
    startTime!: string;

    @Column({ type: 'time' })
    endTime!: string;

    @Column({ type: 'enum', enum: ['PENDING', 'APPROVED', 'REJECTED'], default: 'PENDING' })
    status!: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    imageUrl!: string;

    @ManyToOne(() => Theater, theater => theater.events)
    theater!: Theater;

    @ManyToOne(() => User)
    artist!: User;

    @CreateDateColumn()
    createdAt!: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Theater } from './theater.model';

@Entity('sections')
export class Section {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    name!: string; // Plata, Oro, VIP

    @Column({ type: 'int' })
    capacity!: number;

    @ManyToOne(() => Theater, theater => theater.sections)
    theater!: Theater;
}

import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Section } from './section.model';
import { Event } from './event.model';

@Entity('theaters')
export class Theater {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    name!: string;

    @Column({ type: 'varchar', length: 255 })
    location!: string;

    @Column({ type: 'text', nullable: true })
    description!: string;

    @OneToMany(() => Section, section => section.theater)
    sections!: Section[];

    @OneToMany(() => Event, event => event.theater)
    events!: Event[];
}

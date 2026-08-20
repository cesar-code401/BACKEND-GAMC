import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { User } from '../database/models/user.model';
import { Theater } from '../database/models/theater.model';
import { Section } from '../database/models/section.model';
import { Event } from '../database/models/event.model';
import { Ticket } from '../database/models/ticket.model';
import { Payment } from '../database/models/payment.model';

dotenv.config();

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'gamc_tickets',
    synchronize: true, // Para desarrollo. En prod usar migrations
    logging: false,
    entities: [User, Theater, Section, Event, Ticket, Payment], // Agregar modelos aquí
    migrations: ['src/core/database/migrations/**/*.ts'],
    subscribers: [],
});

export const dbConnection = async () => {
    try {
        await AppDataSource.initialize();
        console.log('Base de datos conectada correctamente');
    } catch (error) {
        console.error('Error al conectar la base de datos:', error);
        throw new Error('Error al iniciar la base de datos');
    }
};

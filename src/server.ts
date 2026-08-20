import express, { Application } from 'express';
import cors from 'cors';
import { dbConnection } from './core/configuration/database.connection';
import userRoutes from './modules/user/routes/user.routes';
import authRoutes from './modules/auth/routes/auth.routes';
import theaterRoutes from './modules/theater/routes/theater.routes';
import eventRoutes from './modules/event/routes/event.routes';
import ticketRoutes from './modules/ticket/routes/ticket.routes';

class Server {
    private app: Application;
    private port: string;
    private apiPaths = {
        auth: '/api/auth',
        users: '/api/users',
        theaters: '/api/theaters',
        events: '/api/events',
        tickets: '/api/tickets'
    };

    constructor() {
        this.app = express();
        this.port = process.env.PORT || '8041';

        // Conectar a base de datos
        this.conectarDB();

        // Middlewares
        this.middlewares();

        // Rutas de mi aplicación
        this.routes();
    }

    async conectarDB() {
        await dbConnection();
    }

    middlewares() {
        // CORS
        this.app.use( cors() );

        // Lectura y parseo del body
        this.app.use( express.json() );

        // Directorio Público
        this.app.use( express.static('public') );
    }

    routes() {
        this.app.use( this.apiPaths.auth, authRoutes );
        this.app.use( this.apiPaths.users, userRoutes );
        this.app.use( this.apiPaths.theaters, theaterRoutes );
        this.app.use( this.apiPaths.events, eventRoutes );
        this.app.use( this.apiPaths.tickets, ticketRoutes );
    }

    listen() {
        this.app.listen( this.port, () => {
            console.log('Servidor corriendo en puerto ' + this.port );
        });
    }
}

export default Server;

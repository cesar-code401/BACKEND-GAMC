import { Request, Response } from 'express';
import { AppDataSource } from '../../../core/configuration/database.connection';
import { Event } from '../../../core/database/models/event.model';
import { Theater } from '../../../core/database/models/theater.model';
import { User } from '../../../core/database/models/user.model';

export const getEvents = async (req: Request, res: Response) => {
    try {
        const eventRepository = AppDataSource.getRepository(Event);
        const events = await eventRepository.find({ relations: { theater: true, artist: true } });
        res.json({ events });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al obtener eventos' });
    }
};

export const createEvent = async (req: Request, res: Response): Promise<void> => {
    const { title, description, category, date, startTime, endTime, theaterId, artistId } = req.body;
    try {
        const eventRepository = AppDataSource.getRepository(Event);
        const theaterRepository = AppDataSource.getRepository(Theater);
        const userRepository = AppDataSource.getRepository(User);

        const theater = await theaterRepository.findOne({ where: { id: theaterId } });
        const artist = await userRepository.findOne({ where: { id: artistId } });

        if (!theater || !artist) {
            res.status(404).json({ msg: 'Teatro o artista no encontrado' });
            return;
        }

        const event = new Event();
        event.title = title;
        event.description = description;
        event.category = category;
        event.date = date;
        event.startTime = startTime;
        event.endTime = endTime;
        event.theater = theater;
        event.artist = artist;

        await eventRepository.save(event);

        res.json({ msg: 'Evento solicitado exitosamente', event });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al crear evento' });
    }
};

export const approveEvent = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { status } = req.body; // 'APPROVED' or 'REJECTED'
    try {
        const eventRepository = AppDataSource.getRepository(Event);
        const eventId = parseInt(id as string, 10);
        const event = await eventRepository.findOne({ where: { id: eventId } });

        if (!event) {
            res.status(404).json({ msg: 'Evento no encontrado' });
            return;
        }

        event.status = status;
        await eventRepository.save(event);

        res.json({ msg: `Evento ${status} exitosamente`, event });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al aprobar evento' });
    }
};

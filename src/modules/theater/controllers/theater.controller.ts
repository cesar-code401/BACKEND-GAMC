import { Request, Response } from 'express';
import { AppDataSource } from '../../../core/configuration/database.connection';
import { Theater } from '../../../core/database/models/theater.model';
import { Section } from '../../../core/database/models/section.model';

export const getTheaters = async (req: Request, res: Response) => {
    try {
        const theaterRepository = AppDataSource.getRepository(Theater);
        const theaters = await theaterRepository.find({ relations: { sections: true } });
        res.json({ theaters });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al obtener teatros' });
    }
};

export const createTheater = async (req: Request, res: Response) => {
    const { name, location, description, sections } = req.body;
    try {
        const theaterRepository = AppDataSource.getRepository(Theater);
        const sectionRepository = AppDataSource.getRepository(Section);

        const theater = new Theater();
        theater.name = name;
        theater.location = location;
        theater.description = description;

        await theaterRepository.save(theater);

        if (sections && sections.length > 0) {
            for (const sec of sections) {
                const section = new Section();
                section.name = sec.name;
                section.capacity = sec.capacity;
                section.theater = theater;
                await sectionRepository.save(section);
            }
        }

        res.json({ msg: 'Teatro creado exitosamente', theater });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al crear teatro' });
    }
};

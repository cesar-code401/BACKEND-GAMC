import { Request, Response } from 'express';
import { AppDataSource } from '../../../core/configuration/database.connection';
import { Ticket } from '../../../core/database/models/ticket.model';
import { Event } from '../../../core/database/models/event.model';
import { User } from '../../../core/database/models/user.model';
import { Section } from '../../../core/database/models/section.model';
import { Payment } from '../../../core/database/models/payment.model';

export const buyTicket = async (req: Request, res: Response): Promise<void> => {
    const { eventId, userId, sectionId, price } = req.body;
    try {
        const eventRepository = AppDataSource.getRepository(Event);
        const userRepository = AppDataSource.getRepository(User);
        const sectionRepository = AppDataSource.getRepository(Section);
        const ticketRepository = AppDataSource.getRepository(Ticket);

        const event = await eventRepository.findOne({ where: { id: eventId } });
        const user = await userRepository.findOne({ where: { id: userId } });
        const section = await sectionRepository.findOne({ where: { id: sectionId } });

        if (!event || !user || !section) {
            res.status(404).json({ msg: 'Datos no encontrados' });
            return;
        }

        const ticket = new Ticket();
        ticket.event = event;
        ticket.user = user;
        ticket.section = section;
        ticket.price = price;
        ticket.status = 'RESERVED';

        await ticketRepository.save(ticket);

        res.json({ msg: 'Entrada reservada, por favor realice el pago', ticket });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al comprar entrada' });
    }
};

export const payTicket = async (req: Request, res: Response): Promise<void> => {
    const { ticketId, method, voucherUrl } = req.body;
    try {
        const ticketRepository = AppDataSource.getRepository(Ticket);
        const paymentRepository = AppDataSource.getRepository(Payment);

        const ticket = await ticketRepository.findOne({ where: { id: ticketId } });

        if (!ticket) {
            res.status(404).json({ msg: 'Entrada no encontrada' });
            return;
        }

        const payment = new Payment();
        payment.ticket = ticket;
        payment.method = method; // QR o CASH
        payment.voucherUrl = voucherUrl;
        payment.status = 'PENDING';

        await paymentRepository.save(payment);

        ticket.status = 'PAID';
        await ticketRepository.save(ticket);

        res.json({ msg: 'Pago registrado y en espera de validación', payment });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al procesar pago' });
    }
};

export const verifyPayment = async (req: Request, res: Response): Promise<void> => {
    const { paymentId, verifiedById } = req.body;
    try {
        const paymentRepository = AppDataSource.getRepository(Payment);
        const userRepository = AppDataSource.getRepository(User);
        const ticketRepository = AppDataSource.getRepository(Ticket);

        const payment = await paymentRepository.findOne({ where: { id: paymentId }, relations: { ticket: true } });
        const official = await userRepository.findOne({ where: { id: verifiedById, role: 'OFFICIAL' } });

        if (!payment || !official) {
            res.status(404).json({ msg: 'Pago no encontrado o Funcionario no autorizado' });
            return;
        }

        payment.status = 'VERIFIED';
        payment.verifiedBy = official;
        await paymentRepository.save(payment);

        const ticket = payment.ticket;
        ticket.status = 'VERIFIED';
        await ticketRepository.save(ticket);

        res.json({ msg: 'Pago verificado exitosamente', payment });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al verificar pago' });
    }
};

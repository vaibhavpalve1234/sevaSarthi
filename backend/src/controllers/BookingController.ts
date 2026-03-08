import { Request, Response } from 'express';
import { BookingManager } from '../services/BookingManager';

export class BookingController {
    constructor(private bookingManager: BookingManager) {}

    getBookings = async (req: Request, res: Response): Promise<void> => {
        try {
            const { user_id, role } = req.query;
            const bookings = await this.bookingManager.getUserBookings(String(user_id), String(role));
            res.json(bookings);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    createBooking = async (req: Request, res: Response): Promise<void> => {
        try {
            const booking = await this.bookingManager.createBooking(req.body);
            res.status(201).json(booking);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    updateStatus = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;
            const { status } = req.body;
            const updated = await this.bookingManager.updateBookingStatus(Number(id), status);
            res.json(updated);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}

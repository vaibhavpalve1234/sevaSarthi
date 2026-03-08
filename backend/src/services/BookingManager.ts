import { IBookingRepository } from '../repositories/interfaces/IBookingRepository';

export class BookingManager {
    constructor(private bookingRepository: IBookingRepository) {}

    async getUserBookings(userId: string, role: string): Promise<any[]> {
        if (!userId || !role) {
            throw new Error("Missing userId or role");
        }
        return await this.bookingRepository.findAllByUserIdAndRole(userId, role);
    }

    async createBooking(bookingData: any): Promise<any> {
        if (!bookingData.customer_id || !bookingData.service_id) {
            throw new Error("Missing required booking fields");
        }
        return await this.bookingRepository.create(bookingData);
    }

    async updateBookingStatus(id: number, status: string): Promise<any> {
        const validStatuses = ['pending', 'accepted', 'cancelled', 'in_progress', 'completed'];
        if (!validStatuses.includes(status)) {
            throw new Error("Invalid status");
        }
        return await this.bookingRepository.updateStatus(id, status);
    }
}

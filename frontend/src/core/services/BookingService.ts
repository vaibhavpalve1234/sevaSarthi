import { ApiClient } from '../api/ApiClient';

export class BookingService {
    private static instance: BookingService;
    private apiClient: ApiClient;

    private constructor() {
        this.apiClient = ApiClient.getInstance();
    }

    public static getInstance(): BookingService {
        if (!BookingService.instance) {
            BookingService.instance = new BookingService();
        }
        return BookingService.instance;
    }

    async getUserBookings(userId: string, role: string): Promise<any[]> {
        return await this.apiClient.get<any[]>(`/bookings?user_id=${userId}&role=${role}`);
    }

    async createBooking(bookingData: any): Promise<any> {
        return await this.apiClient.post<any>('/bookings', bookingData);
    }

    async updateBookingStatus(id: number, status: string): Promise<any> {
        return await this.apiClient.patch<any>(`/bookings/${id}/status`, { status });
    }
}

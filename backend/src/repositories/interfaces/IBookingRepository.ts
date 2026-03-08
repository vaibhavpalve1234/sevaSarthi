export interface IBookingRepository {
    findAllByUserIdAndRole(userId: string, role: string): Promise<any[]>;
    create(booking: any): Promise<any>;
    updateStatus(id: number, status: string): Promise<any>;
}

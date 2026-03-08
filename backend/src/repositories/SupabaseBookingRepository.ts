import { IBookingRepository } from './interfaces/IBookingRepository';
import { Database } from '../config/Database';
import { SupabaseClient } from '@supabase/supabase-js';

export class SupabaseBookingRepository implements IBookingRepository {
    private db: SupabaseClient;

    constructor() {
        this.db = Database.getInstance();
    }

    async findAllByUserIdAndRole(userId: string, role: string): Promise<any[]> {
        const column = role === 'vendor' ? 'vendor_id' : 'customer_id';
        const { data, error } = await this.db
            .from('bookings')
            .select(`
                *,
                services (
                    name,
                    business_name
                )
            `)
            .eq(column, userId);
            
        if (error) {
            console.error('Error fetching bookings:', error);
            return [];
        }

        // Map the nested service data to match the expected flat structure
        return (data || []).map((booking: any) => ({
            ...booking,
            service_name: booking.services?.name || 'Unknown Service',
            business_name: booking.services?.business_name || 'Unknown Business'
        }));
    }

    async create(booking: any): Promise<any> {
        const { data, error } = await this.db
            .from('bookings')
            .insert([
                {
                    customer_id: booking.customer_id,
                    service_id: booking.service_id,
                    vendor_id: booking.vendor_id || null, // Assuming service has a vendor
                    scheduled_at: booking.scheduled_at,
                    location_address: booking.location_address,
                    status: 'pending'
                }
            ])
            .select()
            .single();

        if (error) throw new Error(error.message);
        return data;
    }

    async updateStatus(id: number, status: string): Promise<any> {
        const { data, error } = await this.db
            .from('bookings')
            .update({ status })
            .eq('id', id)
            .select()
            .single();

        if (error) throw new Error(error.message);
        return data;
    }
}

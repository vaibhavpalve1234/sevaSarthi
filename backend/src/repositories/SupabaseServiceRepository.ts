import { IServiceRepository } from './interfaces/IServiceRepository';
import { Database } from '../config/Database';
import { SupabaseClient } from '@supabase/supabase-js';

export class SupabaseServiceRepository implements IServiceRepository {
    private db: SupabaseClient;

    constructor() {
        this.db = Database.getInstance();
    }

    async findAll(): Promise<any[]> {
        const { data, error } = await this.db.from('services').select('*');
        if (error) {
            console.error('Error fetching services:', error);
            return []; // Fallback or throw
        }
        return data || [];
    }

    async findById(id: number): Promise<any> {
        const { data, error } = await this.db.from('services').select('*').eq('id', id).single();
        if (error) throw new Error(error.message);
        return data;
    }
}

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

export class Database {
    private static instance: SupabaseClient;

    private constructor() {}

    public static getInstance(): SupabaseClient {
        if (!Database.instance) {
            const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
            const key = process.env.SUPABASE_KEY || 'placeholder-key';
            Database.instance = createClient(url, key);
        }
        return Database.instance;
    }
}

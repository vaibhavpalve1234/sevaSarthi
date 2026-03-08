import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// TODO: Replace these with your actual Supabase URL and Anon Key
const supabaseUrl = 'https://pfrfpgrwzrmlkhxscfqm.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmcmZwZ3J3enJtbGtoeHNjZnFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwMjI5MjUsImV4cCI6MjA4NzU5ODkyNX0.fkP6TsuhEkUQ-IkUnJArFIkxgVisRhMSO77Tk8Nhgm8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

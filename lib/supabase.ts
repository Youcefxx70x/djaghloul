import 'react-native-get-random-values'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const envSupabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL
const envSupabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY

if (!envSupabaseUrl || !envSupabaseAnonKey) {
  throw new Error(
    'Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY in environment variables.'
  )
}

export const supabaseUrl = envSupabaseUrl
const supabaseAnonKey = envSupabaseAnonKey

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
  db: {
    schema: 'public'
  },
  global: {
    headers: {
      'Content-Type': 'application/json',
      'apikey': supabaseAnonKey
    }
  }
})
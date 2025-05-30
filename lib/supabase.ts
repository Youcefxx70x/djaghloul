import 'react-native-get-random-values'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'
import * as Linking from 'expo-linking'

export const supabaseUrl = "https://bklxckabkospcnssoaix.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJrbHhja2Fia29zcGNuc3NvYWl4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI5NTA2MTcsImV4cCI6MjA1ODUyNjYxN30.ECczUKe4m8wA4yrThn8MbrIPWWIUjh8sIsHRI_rq4QA"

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
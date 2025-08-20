import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yietqzgjnaqanqzyicfv.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlpZXRxemdqbmFxYW5xenlpY2Z2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwMDEyMzEsImV4cCI6MjA3MDU3NzIzMX0.jqv7MQTZBVl1wA6Vv6cbZyaTvAk7j17LPKW-x7Hvr_Y'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
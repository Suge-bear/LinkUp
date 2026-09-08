import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://iclooazkmzzblmjwzbxa.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImljbG9vYXprbXp6Ymxtand6YnhhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyNTUyMzUsImV4cCI6MjA5NzgzMTIzNX0.NJSD0HqW91BWMyRmCIj61vC-bC5DecwSJZxGmH8AThU"

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
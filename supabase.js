// ============================================================
//   SWEAT SORORITY — Supabase Configuration
// ============================================================

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const SUPABASE_URL  = 'https://pkvssozvtnxofupcsywq.supabase.co'
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBrdnNzb3p2dG54b2Z1cGNzeXdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyOTc3ODQsImV4cCI6MjA4OTg3Mzc4NH0.w16Vakrhl-VfUb-NTjrkMx7hS68Wk7MQJ4C2wNOMuek'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON)

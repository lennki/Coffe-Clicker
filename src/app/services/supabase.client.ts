import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'https://supa-coffee.pr.holz-edv.de/';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzQ4OTg4MDAwLCJleHAiOjE5MDY3NTQ0MDB9.dZVfXBPgkwJSyFBwNJNo9TNpug8yOO7LAHTLR-hPa1g';

export const supabase = createClient(supabaseUrl, supabaseKey);
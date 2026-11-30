import { createClient } from "@supabase/supabase-js";

// Projet Supabase de Noustep (utilisé par la page /delete-account).
// La clé « publishable » est publique par conception : elle est faite pour être dans le navigateur.
const SUPABASE_URL = "https://sndtalgrtmgevvbywiut.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNuZHRhbGdydG1nZXZ2Ynl3aXV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTczNjE0NjcsImV4cCI6MjA3MjkzNzQ2N30.PqFj7yqzxeRo8imetxktRQ--xZmaTzi-H_g-8NuyLYY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

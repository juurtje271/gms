import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_https://fwzpaxyhndyqhxguzlxz.supabase.co,
  import.meta.env.VITE_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ3enBheHlobmR5cWh4Z3V6bHh6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY2NzI1ODEsImV4cCI6MjA5MjI0ODU4MX0.v0AsG095eWJEb2j-d0GLuReXJxzK6rwCYLqiRKwq3rw
);
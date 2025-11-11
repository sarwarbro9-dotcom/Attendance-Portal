import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://bmtypwvkaphvziqhruoe.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtdHlwd3ZrYXBodnppcWhydW9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NzU2NTcsImV4cCI6MjA3MjA1MTY1N30.5rVLdZsj9RmNzHFCG7yxxB6S_manefypiDWu9TFCb2s";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

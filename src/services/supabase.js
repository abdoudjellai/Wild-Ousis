import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://nhgeazwhzgqtqbljpbyk.supabase.co";
const supabaseKey = "sb_publishable_G8CXmcWC-pk7Od0kzTB77w_fwnE9YfO";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

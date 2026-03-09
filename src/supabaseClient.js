import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://papffellytmoalzcjnza.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBhcGZmZWxseXRtb2FsemNqbnphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyNzEyNTUsImV4cCI6MjA4Nzg0NzI1NX0.McFuCNhQPakbbZfO6s-yX-ghrDpKZMizoRV0uExNY2M";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
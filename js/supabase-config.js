
  
const SUPABASE_URL = "SUPABASE_URL=https://sasofgwkwmzeifcuefsv.supabase.co";

const SUPABASE_KEY = "SUPABASE_PUBLISHABLE_KEY=sb_publishable_HqkidicUNH93c88AW0XSTQ_LG9sVTVR";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("Supabase conectado!");

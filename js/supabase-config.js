
  
"javascript"
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://sasofgwkwmzeifcuefsv.supabase.co';

const SUPABASE_KEY = 'sb_publishable_HqkidicUNH93c88AW0XSTQ_LG9sVTVR';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

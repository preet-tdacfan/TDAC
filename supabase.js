
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

// Your Supabase project URL
const SUPABASE_URL =
  "https://irufgdttqwcjndkvasmw.supabase.co";

// Paste your PUBLISHABLE key between the quotes
const SUPABASE_PUBLISHABLE_KEY =
"sb_publishable_vN8_384lsgPGamySfkJBDg_tXcCrWVj";
// Connect to Supabase
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("🎪 Supabase connected!");

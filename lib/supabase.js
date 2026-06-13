import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://pczuvlmkfkuxcojfunbo.supabase.co';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjenV2bG1rZmt1eGNvamZ1bmJvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyOTk1MTYsImV4cCI6MjA5Njg3NTUxNn0.zvFPgSOUiOpxXKfoZDoTM4v65nVBvRgFgYLT3U1mDM0';

export const supabase = createClient(url, key);

export const CATEGORIES = {
  superieur: { label: 'Supérieur', desc: "Universités d'État et privées" },
  formation_pro: { label: 'Formation professionnelle', desc: 'Centres de formation aux métiers' },
  secondaire: { label: 'Secondaire', desc: 'Lycées et collèges, publics et privés' },
  primaire: { label: 'Primaire & Maternelle', desc: 'Écoles primaires et maternelles' },
  creche: { label: 'Crèche', desc: 'Crèches et garderies' },
};

export const REGIONS = [
  'Adamaoua', 'Centre', 'Est', 'Extrême-Nord', 'Littoral',
  'Nord', 'Nord-Ouest', 'Ouest', 'Sud', 'Sud-Ouest',
];

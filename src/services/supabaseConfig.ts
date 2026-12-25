/**
 * Placeholder configuration for future Supabase authentication and database sync.
 * Keep all environment secrets out of source control and use EXPO_PUBLIC_* only
 * for public client keys (anon key) once Supabase is connected in Phase 2.
 */
export const supabaseConfig = {
  isConfigured: false,
  provider: 'Supabase',
  plannedTables: ['profiles', 'tasks', 'habits', 'habit_logs', 'goals', 'events', 'reflections'],
} as const;

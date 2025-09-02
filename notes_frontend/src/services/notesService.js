import { supabase } from '../supabaseClient';

/**
 * Notes table structure suggestion (SQL):
 * create table if not exists notes (
 *   id uuid primary key default gen_random_uuid(),
 *   title text not null,
 *   content text not null,
 *   created_at timestamp with time zone default now(),
 *   updated_at timestamp with time zone default now()
 * );
 * create index if not exists idx_notes_updated_at on notes(updated_at desc);
 */

// PUBLIC_INTERFACE
export async function listNotes() {
  /** Fetches all notes ordered by updated_at descending. */
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('updated_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

// PUBLIC_INTERFACE
export async function createNote({ title, content }) {
  /** Creates a new note with title and content. */
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from('notes')
    .insert([{ title, content, created_at: now, updated_at: now }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

// PUBLIC_INTERFACE
export async function updateNote(id, { title, content }) {
  /** Updates an existing note by id. */
  const { data, error } = await supabase
    .from('notes')
    .update({ title, content, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// PUBLIC_INTERFACE
export async function deleteNote(id) {
  /** Deletes a note by id. */
  const { error } = await supabase.from('notes').delete().eq('id', id);
  if (error) throw error;
  return true;
}

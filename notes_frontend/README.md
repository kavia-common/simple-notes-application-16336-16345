# Simple Notes - React + Supabase

A lightweight, modern notes app UI built with React and vanilla CSS, persisting data to Supabase.

## Features

- List, create, edit, delete notes
- Responsive grid layout
- Minimal, modern styling (no heavy UI frameworks)
- Dark/Light theme toggle
- Search notes locally
- Supabase-backed persistence

## Quick start

1) Install dependencies
   npm install

2) Configure environment
   Copy .env.example to .env and fill in:
   - REACT_APP_SUPABASE_URL
   - REACT_APP_SUPABASE_KEY

3) Create Supabase table (SQL)
   -- Enable pgcrypto extension if needed for gen_random_uuid()
   -- create extension if not exists "pgcrypto";
   create table if not exists notes (
     id uuid primary key default gen_random_uuid(),
     title text not null,
     content text not null,
     created_at timestamp with time zone default now(),
     updated_at timestamp with time zone default now()
   );
   create index if not exists idx_notes_updated_at on notes(updated_at desc);

4) Start the app
   npm start
   Open http://localhost:3000

## Notes

- This app uses only the anon public key in the browser. Ensure your Supabase Row Level Security (RLS) policies allow read/write for notes as intended for your use case, e.g. open for demo or restricted per user if you add auth later.
- Env vars are only read at build time; restart dev server when changing .env.

## Scripts

- npm start
- npm test
- npm run build

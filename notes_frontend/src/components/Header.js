import React from 'react';

// PUBLIC_INTERFACE
export function Header({ theme, onToggleTheme }) {
  /** Header with app title and theme toggle */
  return (
    <header className="header" role="banner">
      <div className="header-inner">
        <div className="brand" aria-label="App brand">
          <div className="brand-logo" aria-hidden="true" />
          <div className="brand-title">Simple Notes</div>
          <span className="badge" title="Data stored in Supabase">Supabase</span>
        </div>
        <div className="space" />
        <button
          className="btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>
    </header>
  );
}
```

````write file="simple-notes-application-16336-16345/notes_frontend/src/components/Toolbar.js"
import React from 'react';

// PUBLIC_INTERFACE
export function Toolbar({ onAdd, query, onQueryChange }) {
  /** Toolbar with actions and search */
  return (
    <div className="toolbar">
      <div className="toolbar-inner">
        <button className="btn btn-primary" onClick={onAdd}>
          + New note
        </button>
        <div className="space" />
        <input
          className="input"
          placeholder="Search notes..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          aria-label="Search notes"
        />
      </div>
    </div>
  );
}
```

````write file="simple-notes-application-16336-16345/notes_frontend/src/components/NotesList.js"
import React from 'react';
import { NoteCard } from './NoteCard';

// PUBLIC_INTERFACE
export function NotesList({ notes, onEdit, onDelete }) {
  /** Renders grid of notes or empty state */
  if (!notes || notes.length === 0) {
    return <div className="container"><div className="empty">No notes yet. Create your first note!</div></div>;
  }

  return (
    <div className="container">
      <div className="notes-grid" role="list">
        {notes.map((n) => (
          <NoteCard
            key={n.id}
            note={n}
            onEdit={() => onEdit(n)}
            onDelete={() => onDelete(n)}
          />
        ))}
      </div>
    </div>
  );
}
```

````write file="simple-notes-application-16336-16345/notes_frontend/src/components/NoteCard.js"
import React from 'react';

function formatDate(d) {
  try {
    const dt = typeof d === 'string' ? new Date(d) : d;
    return dt.toLocaleString();
  } catch {
    return '';
  }
}

// PUBLIC_INTERFACE
export function NoteCard({ note, onEdit, onDelete }) {
  /** Single note card */
  return (
    <article className="note-card" role="listitem" aria-label={`Note: ${note.title}`}>
      <h3 className="note-title">{note.title}</h3>
      <div className="note-content">{note.content}</div>
      <div className="note-footer">
        <span className="note-date">Updated {formatDate(note.updated_at || note.created_at)}</span>
        <div className="row">
          <button className="btn" onClick={onEdit} aria-label="Edit note">Edit</button>
          <button className="btn btn-accent" onClick={onDelete} aria-label="Delete note">Delete</button>
        </div>
      </div>
    </article>
  );
}
```

````write file="simple-notes-application-16336-16345/notes_frontend/src/components/NoteModal.js"
import React, { useEffect, useRef, useState } from 'react';

// PUBLIC_INTERFACE
export function NoteModal({ open, initialValue, onCancel, onSave }) {
  /**
   * Modal dialog for creating/updating a note.
   * initialValue: { title, content }
   */
  const [title, setTitle] = useState(initialValue?.title || '');
  const [content, setContent] = useState(initialValue?.content || '');
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTitle(initialValue?.title || '');
      setContent(initialValue?.content || '');
    }
  }, [open, initialValue]);

  if (!open) return null;

  const handleSave = () => {
    const t = title.trim();
    const c = content.trim();
    if (!t) return;
    onSave({ title: t, content: c });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal" ref={dialogRef}>
        <div className="modal-header">
          <div className="modal-title">{initialValue?.id ? 'Edit note' : 'New note'}</div>
          <button className="btn" onClick={onCancel} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">
          <input
            className="input"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <textarea
            className="input"
            style={{ minHeight: 160, resize: 'vertical' }}
            placeholder="Write your note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onCancel}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={!title.trim()}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
```

````write file="simple-notes-application-16336-16345/notes_frontend/src/components/ConfirmDialog.js"
import React from 'react';

// PUBLIC_INTERFACE
export function ConfirmDialog({ open, title = 'Confirm', message, onCancel, onConfirm }) {
  /** Simple confirmation modal */
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal" style={{ maxWidth: 420 }}>
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="btn" onClick={onCancel} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">
          <div style={{ color: 'var(--muted)' }}>{message}</div>
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onCancel}>Cancel</button>
          <button className="btn btn-accent" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}
```

Explanation: Overwrite App.js to integrate components and services, with CRUD flows and theme persistence.
````edit file="simple-notes-application-16336-16345/notes_frontend/src/App.js"
<<<<<<< SEARCH
import React, { useState, useEffect } from 'react';
import logo from './logo.svg';
import './App.css';

// PUBLIC_INTERFACE
function App() {
  const [theme, setTheme] = useState('light');

  // Effect to apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // PUBLIC_INTERFACE
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="App">
      <header className="App-header">
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <p>
          Current theme: <strong>{theme}</strong>
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
=======
import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import { Header } from './components/Header';
import { Toolbar } from './components/Toolbar';
import { NotesList } from './components/NotesList';
import { NoteModal } from './components/NoteModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { listNotes, createNote, updateNote, deleteNote } from './services/notesService';

/**
 * Main application component: manages theme, data loading, CRUD flows.
 */
function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [editNote, setEditNote] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [error, setError] = useState('');

  // Apply theme to document element and persist
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Load notes on mount
  useEffect(() => {
    let canceled = false;
    async function load() {
      setLoading(true);
      try {
        const data = await listNotes();
        if (!canceled) setNotes(data);
      } catch (e) {
        console.error(e);
        if (!canceled) setError(e.message || 'Failed to load notes');
      } finally {
        if (!canceled) setLoading(false);
      }
    }
    load();
    return () => { canceled = true; };
  }, []);

  // Derived filtered notes
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(n =>
      n.title?.toLowerCase().includes(q) || n.content?.toLowerCase().includes(q)
    );
  }, [notes, query]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  // Create flow
  const handleAdd = () => setEditNote({ title: '', content: '' });

  const handleSave = async (payload) => {
    try {
      setError('');
      if (editNote?.id) {
        const updated = await updateNote(editNote.id, payload);
        setNotes(prev => prev.map(n => (n.id === updated.id ? updated : n)));
      } else {
        const created = await createNote(payload);
        setNotes(prev => [created, ...prev]);
      }
      setEditNote(null);
    } catch (e) {
      console.error(e);
      setError(e.message || 'Failed to save note');
    }
  };

  // Edit flow
  const handleEdit = (note) => setEditNote(note);

  // Delete flow
  const requestDelete = (note) => setConfirmDelete(note);
  const confirmDeleteAction = async () => {
    try {
      await deleteNote(confirmDelete.id);
      setNotes(prev => prev.filter(n => n.id !== confirmDelete.id));
      setConfirmDelete(null);
    } catch (e) {
      console.error(e);
      setError(e.message || 'Failed to delete note');
    }
  };

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Toolbar onAdd={handleAdd} query={query} onQueryChange={setQuery} />

      <main className="main" role="main">
        {error ? (
          <div className="container">
            <div className="empty" role="alert">Error: {error}</div>
          </div>
        ) : null}

        {loading ? (
          <div className="container">
            <div className="empty">Loading notes…</div>
          </div>
        ) : (
          <NotesList notes={filtered} onEdit={handleEdit} onDelete={requestDelete} />
        )}
      </main>

      <NoteModal
        open={!!editNote}
        initialValue={editNote}
        onCancel={() => setEditNote(null)}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete note"
        message={`Are you sure you want to delete "${confirmDelete?.title || 'Untitled'}"?`}
        onCancel={() => setConfirmDelete(null)}
        onConfirm={confirmDeleteAction}
      />
    </div>
  );
}

export default App;
>>>>>>> REPLACE

import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../AuthContext';

const emptyDraft = { title: '', content: '' };

export default function NotesApp() {
  const { token, user, logout } = useAuth();
  const [notes, setNotes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(emptyDraft);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError('');
      try {
        const data = await api.getNotes(token);
        if (!cancelled) {
          setNotes(data.notes);
          if (data.notes.length > 0) {
            const first = data.notes[0];
            setSelectedId(first._id);
            setDraft({ title: first.title, content: first.content });
          }
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);


  const filteredNotes = notes.filter((note) => {
    return note.title.toLowerCase().includes(search.toLowerCase())
     || note.content.toLowerCase().includes(search.toLowerCase())
  }).sort((a,b) => {
    if(a.pinned && !b.pinned) return -1; 
    if(!a.pinned && b.pinned) return 1;
    return 0;
   } )

  function selectNote(note) {
    setSelectedId(note._id);
    setDraft({ title: note.title, content: note.content });
    setStatus('');
    setError('');
  }

  function startNew() {
    setSelectedId(null);
    setDraft(emptyDraft);
    setStatus('');
    setError('');
  }

   async function handlePin(id,note) {
    setSaving(true)
    setError('')
    setStatus('')
    try {
      const data = await api.updateNote(token, id, {pinned : note.pinned === true ? false : true})
      setNotes((prev) => prev.map(n => n._id === id ? data.note : n))
      setStatus(data.note.pinned === true ? "Note Pinned" : "Note UnPinned")
    } catch (err) {
      setError(err.message)
    } finally{
      setSaving(false)
    }  }

  async function handleSave(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setStatus('');

    try {
      if (selectedId) {
        const data = await api.updateNote(token, selectedId, draft);
        setNotes((prev) => prev.map((n) => (n._id === selectedId ? data.note : n)));
        setStatus('Note updated');
      } else {
        const data = await api.createNote(token, draft);
        setNotes((prev) => [data.note, ...prev]);
        setSelectedId(data.note._id);
        setDraft({ title: data.note.title, content: data.note.content });
        setStatus('Note created');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!selectedId) return;
    if (!window.confirm('Delete this note?')) return;

    setSaving(true);
    setError('');
    setStatus('');

    try {
      await api.deleteNote(token, selectedId);
      const remaining = notes.filter((n) => n._id !== selectedId);
      setNotes(remaining);
      if (remaining.length > 0) {
        selectNote(remaining[0]);
      } else {
        startNew();
      }
      setStatus('Note deleted');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b border-line bg-panel/85 px-4 py-3 backdrop-blur-md sm:px-5">
        <div>
          <p className="font-display text-xl font-semibold tracking-tight text-accent-dark">Notes</p>
          <p className="text-sm text-muted">Signed in as {user?.name}</p>
        </div>
      
        <button
          type="button"
          onClick={logout}
          className="px-3 py-1.5 text-sm font-medium text-accent-dark underline underline-offset-4 transition hover:text-accent"
        >
          Log out
        </button>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[minmax(240px,320px)_1fr]">
        <aside className="max-h-[280px] overflow-auto border-b border-line bg-panel/70 p-4 md:max-h-none md:border-b-0 md:border-r">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
            <h2 className="font-display text-lg font-semibold tracking-tight">Your notes</h2>
            <p className='text-sm text-muted'>{filteredNotes.length === 1 ? '1 note' : `${filteredNotes.length} notes`}</p>
            </div>
           
            <button
              type="button"
              onClick={startNew}
              className="bg-accent px-4 py-1.5 text-sm font-medium text-white transition hover:bg-accent-dark hover:rounded-md"
            >
              New
            </button>
            
          </div>
          <div className='mb-4'>
          <input type="text" className='border rounded-md border-line bg-transparent px-1.5 py-2 font-display text-sm tracking-tight text-ink outline-none transition focus:border-accent placeholder:text-muted' placeholder='Search notes' value={search} onChange={(e) => setSearch(e.target.value)}/>
        </div>
      {search && filteredNotes.length ===0 &&(
        <p className='text-sm text-muted'>No matching notes.</p>
      )}
          {loading && <p className="text-sm text-muted">Loading notes…</p>}
          {!loading && notes.length === 0 && (
            <p className="text-sm text-muted">No notes yet. Create your first one.</p>
          )}

          <ul className="grid gap-2">
            {filteredNotes.map((note) => {
              const active = note._id === selectedId;
              return (
                <li key={note._id}>
                  <button
                    type="button"
                    onClick={() => selectNote(note)}
                    className={`grid w-full gap-1 border px-3 py-2.5 text-left transition ${
                      active
                        ? 'border-line bg-panel shadow-sm'
                        : 'border-transparent hover:border-line hover:bg-panel/80'
                    }`}
                  >
                    <span className="flex min-w-0 items-center justify-between gap-2">
                      <span className="truncate font-semibold text-ink">{note.title || 'Untitled'}</span>
                      {note.pinned && (
                        <span className="shrink-0 text-xs font-medium text-accent-dark">
                          Pinned
                        </span>
                      )}
                    </span>
                    <span className="truncate text-sm text-muted">{note.content || 'Empty note'}</span>
                    {note.updatedAt && (
                      <span className="text-xs text-muted">
                        Updated{' '}
                        {new Date(note.updatedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                          hour12: true,
                        })}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <main className="p-4 sm:p-5">
          <form onSubmit={handleSave} className="mx-auto grid max-w-3xl gap-4">
            <input
              className="border-0 border-b border-line bg-transparent px-0 py-2 font-display text-2xl tracking-tight text-ink outline-none transition focus:border-accent sm:text-3xl"
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              placeholder="Note title"
              required
            />
            <textarea
              className="min-h-[320px] resize-y border border-line bg-panel px-3 py-3 leading-relaxed text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              value={draft.content}
              onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
              placeholder="Write your note…"
              rows={16} 
              />

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-accent px-4 py-2.5 font-medium text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60 hover:rounded-md"
              >
                {saving ? 'Saving…' : selectedId ? 'Update note' : 'Create note'}
              </button>
              {selectedId && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={saving}
                  className="border border-danger/35 px-5 py-2.5 font-medium text-danger transition hover:bg-danger/5 disabled:cursor-not-allowed disabled:opacity-60 hover:rounded-md"
                >
                  Delete
                </button>
              )}
              {selectedId && (
                <button
                  type="button"
                  onClick={() =>
                    handlePin(
                      selectedId,
                      notes.find((n) => n._id === selectedId)
                    )
                  }
                  disabled={saving || !notes.find((n) => n._id === selectedId)}
                  className={`px-5 py-2.5 font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${
                    notes.find((n) => n._id === selectedId)?.pinned
                      ? 'border border-accent bg-accent/10 text-accent-dark hover:bg-accent/15'
                      : 'border border-line bg-transparent text-ink hover:bg-line/60'
                  }`}
                >
                  {notes.find((n) => n._id === selectedId)?.pinned ? 'Unpin note' : 'Pin note'}
                </button>
              )}
            </div>

            {error && (
              <p className="rounded-sm border border-danger/20 bg-danger/5 px-3 py-2 text-sm text-danger" role="alert">
                {error}
              </p>
            )}
            {status && !error && (
              <p className="rounded-sm border border-success/20 bg-success/5 px-3 py-2 text-sm text-success">
                {status}
              </p>
            )}
          </form>
        </main>
      </div>
    </div>
  );
}

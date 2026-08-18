import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import NoteForm from './components/NoteForm.jsx'
import NoteList from './components/NoteList.jsx'
import { getInitialNotes, saveNotes } from './utils/local-data.js'
import './App.css'

function App() {
  const [notes, setNotes] = useState(getInitialNotes)
  const [query, setQuery] = useState('')

  useEffect(() => {
    saveNotes(notes)
  }, [notes])

  function handleAddNote(newNote) {
    setNotes((prev) => [
      {
        id: crypto.randomUUID(),
        archived: false,
        createdAt: new Date().toISOString(),
        ...newNote,
      },
      ...prev,
    ])
  }

  function handleDeleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }

  function handleToggleArchive(id) {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, archived: !note.archived } : note)),
    )
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(query.toLowerCase()),
  )
  const activeNotes = filteredNotes.filter((note) => !note.archived)
  const archivedNotes = filteredNotes.filter((note) => note.archived)

  return (
    <div className="app">
      <Header />
      <main className="app__content">
        <NoteForm onAddNote={handleAddNote} />
        <SearchBar query={query} onQueryChange={setQuery} />

        <section className="note-section">
          <h2 className="note-section__title">Catatan Aktif ({activeNotes.length})</h2>
          <NoteList
            notes={activeNotes}
            onDelete={handleDeleteNote}
            onToggleArchive={handleToggleArchive}
          />
        </section>

        <section className="note-section">
          <h2 className="note-section__title">Arsip ({archivedNotes.length})</h2>
          <NoteList
            notes={archivedNotes}
            onDelete={handleDeleteNote}
            onToggleArchive={handleToggleArchive}
          />
        </section>
      </main>
    </div>
  )
}

export default App

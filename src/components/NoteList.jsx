import NoteItem from './NoteItem.jsx'

function NoteList({ notes, onDelete, onToggleArchive }) {
  if (notes.length === 0) {
    return <p className="note-list__empty">Belum ada catatan di sini.</p>
  }

  return (
    <div className="note-list">
      {notes.map((note, index) => (
        <NoteItem
          key={note.id}
          note={note}
          rotation={index % 5}
          onDelete={onDelete}
          onToggleArchive={onToggleArchive}
        />
      ))}
    </div>
  )
}

export default NoteList

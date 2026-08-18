const COLOR_VARIANTS = ['yellow', 'mint', 'pink', 'lavender', 'peach']

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function NoteItem({ note, rotation, onDelete, onToggleArchive }) {
  const color = COLOR_VARIANTS[rotation % COLOR_VARIANTS.length]

  return (
    <article className={`note-card note-card--${color} note-card--rotate-${rotation}`}>
      <span className="note-card__pin" />
      <h3 className="note-card__title">{note.title}</h3>
      <p className="note-card__body">{note.body}</p>
      <time className="note-card__date">{formatDate(note.createdAt)}</time>
      <div className="note-card__actions">
        <button onClick={() => onToggleArchive(note.id)} className="note-card__action">
          {note.archived ? 'Aktifkan' : 'Arsipkan'}
        </button>
        <button
          onClick={() => onDelete(note.id)}
          className="note-card__action note-card__action--danger"
        >
          Hapus
        </button>
      </div>
    </article>
  )
}

export default NoteItem

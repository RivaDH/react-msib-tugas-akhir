import { useState } from 'react'

const MAX_TITLE_LENGTH = 50

function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return

    onAddNote({ title: title.trim(), body: body.trim() })
    setTitle('')
    setBody('')
  }

  const remaining = MAX_TITLE_LENGTH - title.length

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        maxLength={MAX_TITLE_LENGTH}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Judul catatan"
        className="note-form__title"
      />
      <span className="note-form__counter">{remaining} karakter tersisa</span>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Tulis isi catatan di sini..."
        className="note-form__body"
        rows={4}
      />
      <button type="submit" className="note-form__submit">
        Tempel Catatan
      </button>
    </form>
  )
}

export default NoteForm

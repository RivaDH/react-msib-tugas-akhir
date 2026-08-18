const STORAGE_KEY = 'catatan-app-notes'

export function getInitialNotes() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) return JSON.parse(stored)

  const seed = [
    {
      id: crypto.randomUUID(),
      title: 'Belajar React Hooks',
      body: 'Pahami useState dan useEffect sebelum lanjut ke custom hooks.',
      archived: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: crypto.randomUUID(),
      title: 'Belanja Bulanan',
      body: 'Beras, telur, kopi, dan sabun cuci piring.',
      archived: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: crypto.randomUUID(),
      title: 'Ide Proyek Akhir',
      body: 'Aplikasi catatan dengan fitur arsip dan pencarian.',
      archived: true,
      createdAt: new Date().toISOString(),
    },
  ]
  saveNotes(seed)
  return seed
}

export function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
}

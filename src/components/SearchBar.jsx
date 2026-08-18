function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Cari catatan berdasarkan judul..."
        className="search-bar__input"
      />
    </div>
  )
}

export default SearchBar

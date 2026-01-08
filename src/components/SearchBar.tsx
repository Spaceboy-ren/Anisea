function SearchBar({ query, setQuery, searchAnime }) {
  return (
    <div className="max-w-xl mx-auto flex gap-2">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search anime..."
        className="flex-1 px-4 py-3 rounded-lg bg-zinc-800 outline-none"
      />

      <button
        onClick={searchAnime}
        className="px-6 rounded-lg bg-purple-600 hover:bg-purple-700 transition"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;

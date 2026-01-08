import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchSection from "./components/SearchSection";
import AnimeGrid from "./components/AnimeGrid";

function App() {
  // 🔹 State (single source of truth)
  const [query, setQuery] = useState("");
  const [anime, setAnime] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // 🔹 Logic
const searchAnime = async (q) => {
  if (!q.trim()) return;

  setLoading(true);
  setHasSearched(true);

  try {
    const res = await fetch(
      `https://api.jikan.moe/v4/anime?q=${q}`
    );
    const data = await res.json();
    setAnime(data.data || []);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};


  const clear = () => {
    setAnime([]);
    setQuery("");
    setHasSearched(false);
  };


  return (
    <>
      {/* Visual only */}
      <Navbar />

      {/* Hero = layout shell */}
      <Hero>
        <SearchSection
          query={query}
          setQuery={setQuery}
          searchAnime={searchAnime}
          clear = {clear}
        />
      </Hero>

      {/* Results */}
      {hasSearched && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : (
            <AnimeGrid anime={anime} />
          )}
        </section>
      )}
    </>
  );
}

export default App;

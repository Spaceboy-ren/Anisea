import AnimeCard from "./AnimeCard";

function AnimeGrid({ anime }) {
  if (anime.length === 0) {
    return (
      <p className="text-center mt-10 text-gray-500">
        No anime found
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
      {anime.map((a) => (
        <AnimeCard key={a.mal_id} anime={a} />
      ))}
    </div>
  );
}

export default AnimeGrid;

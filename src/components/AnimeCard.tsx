function AnimeCard({ anime }) {
  return (
    <div className="rounded-xl overflow-hidden hover:scale-105 transition">
      <img
        src={anime.images.jpg.image_url}
        alt={anime.title}
        className="w-full h-60 object-cover"
      />

      <div className="p-4">
        <h2 className="font-semibold line-clamp-1">
          {anime.title}
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          ⭐ {anime.score ?? "N/A"}
        </p>
      </div>
    </div>
  );
}

export default AnimeCard;

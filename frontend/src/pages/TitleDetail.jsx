import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, Play, Plus, ThumbsUp, Volume2, VolumeX } from 'lucide-react';
import { mockMovies } from '../mock/mockData';

const TitleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [muted, setMuted] = useState(true);
  const [similarMovies, setSimilarMovies] = useState([]);

  useEffect(() => {
    // Find the movie from mock data
    let foundMovie = null;
    for (const category in mockMovies) {
      foundMovie = mockMovies[category].find((m) => m.id === parseInt(id));
      if (foundMovie) break;
    }
    setMovie(foundMovie);

    // Get similar movies (random from all categories)
    const allMovies = Object.values(mockMovies).flat();
    const similar = allMovies
      .filter((m) => m.id !== parseInt(id))
      .sort(() => 0.5 - Math.random())
      .slice(0, 6);
    setSimilarMovies(similar);
  }, [id]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#181818] min-h-screen">
      {/* Close Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-6 right-6 z-50 w-10 h-10 rounded-full bg-[#181818] flex items-center justify-center hover:bg-[#282828] transition-colors"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      {/* Hero Section with Trailer */}
      <div className="relative h-[70vh] w-full">
        <div className="absolute inset-0">
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
        </div>

        {/* Content Overlay */}
        <div className="relative h-full flex flex-col justify-end px-4 md:px-12 pb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {movie.title}
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => navigate(`/watch/${movie.id}`)}
              className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-semibold text-lg hover:bg-white/90 transition-colors"
            >
              <Play className="w-6 h-6 fill-current" />
              Play
            </button>
            <button className="w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors">
              <Plus className="w-6 h-6 text-white" />
            </button>
            <button className="w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors">
              <ThumbsUp className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => setMuted(!muted)}
              className="ml-auto w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors"
            >
              {muted ? (
                <VolumeX className="w-6 h-6 text-white" />
              ) : (
                <Volume2 className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="px-4 md:px-12 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-4 text-sm">
              <span className="text-green-500 font-semibold">{movie.rating}</span>
              <span className="text-white">{movie.year}</span>
              <span className="border border-gray-400 px-2 py-0.5 text-gray-300">
                {movie.maturity}
              </span>
              {movie.seasons && (
                <span className="text-white">{movie.seasons}</span>
              )}
              {movie.duration && (
                <span className="text-white">{movie.duration}</span>
              )}
            </div>

            <p className="text-white text-lg leading-relaxed">
              {movie.description}
            </p>
          </div>

          {/* Right Column */}
          <div className="space-y-4 text-sm">
            <div>
              <span className="text-gray-400">Cast: </span>
              <span className="text-white">Various Actors</span>
            </div>
            <div>
              <span className="text-gray-400">Genres: </span>
              <span className="text-white">{movie.genre}</span>
            </div>
            <div>
              <span className="text-gray-400">This show is: </span>
              <span className="text-white">Suspenseful, Exciting</span>
            </div>
          </div>
        </div>

        {/* Similar Titles */}
        <div className="mt-16">
          <h2 className="text-white text-2xl font-semibold mb-6">More Like This</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {similarMovies.map((similar) => (
              <div
                key={similar.id}
                onClick={() => navigate(`/title/${similar.id}`)}
                className="bg-[#2f2f2f] rounded overflow-hidden cursor-pointer hover:scale-105 transition-transform"
              >
                <img
                  src={similar.backdrop}
                  alt={similar.title}
                  className="w-full aspect-video object-cover"
                />
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-green-500 text-sm font-semibold">
                      {similar.rating}
                    </span>
                    <span className="text-gray-400 text-xs">{similar.year}</span>
                  </div>
                  <h3 className="text-white font-semibold">{similar.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-3">
                    {similar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleDetail;

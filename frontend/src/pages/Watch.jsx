import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, Volume2, VolumeX, SkipBack } from 'lucide-react';
import { mockMovies } from '../mock/mockData';

const Watch = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    // Find the movie from mock data
    let foundMovie = null;
    for (const category in mockMovies) {
      foundMovie = mockMovies[category].find((m) => m.id === parseInt(id));
      if (foundMovie) break;
    }
    setMovie(foundMovie);

    // Hide controls after 3 seconds
    const timer = setTimeout(() => {
      setShowControls(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [id]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div
      className="relative h-screen w-screen bg-black"
      onMouseMove={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* YouTube Player */}
      <div className="w-full h-full">
        <iframe
          src={`https://www.youtube.com/embed/${movie.videoId}?autoplay=1&controls=0&showinfo=0&rel=0&modestbranding=1`}
          title={movie.title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Controls Overlay */}
      {showControls && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80 pointer-events-none">
          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between pointer-events-auto">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
            >
              <SkipBack className="w-6 h-6" />
              <span className="text-lg font-semibold">Back</span>
            </button>
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Bottom Bar */}
          <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-auto">
            <div className="mb-4">
              <div className="w-full h-1 bg-gray-600 rounded-full">
                <div className="h-full bg-[#E50914] rounded-full" style={{ width: '30%' }} />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-white text-2xl font-bold mb-1">{movie.title}</h2>
                <p className="text-gray-300 text-sm">{movie.genre}</p>
              </div>
              <div className="flex items-center gap-4">
                <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Volume2 className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Watch;

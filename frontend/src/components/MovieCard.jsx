import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className="relative min-w-[200px] md:min-w-[280px] cursor-pointer transition-all duration-300 ease-in-out group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/title/${movie.id}`)}
    >
      {/* Main Card */}
      <div
        className={`rounded overflow-hidden transition-all duration-300 ${
          isHovered ? 'scale-125 shadow-2xl z-50' : 'scale-100'
        }`}
      >
        {/* Image */}
        <div className="relative aspect-video bg-gray-800">
          <img
            src={movie.poster || movie.backdrop}
            alt={movie.title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-800 animate-pulse" />
          )}
        </div>

        {/* Hover Content */}
        {isHovered && (
          <div className="bg-[#181818] p-4 space-y-3">
            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/watch/${movie.id}`);
                }}
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <Play className="w-4 h-4 text-black fill-current" />
              </button>
              <button
                onClick={(e) => e.stopPropagation()}
                className="w-8 h-8 rounded-full border-2 border-gray-500 flex items-center justify-center hover:border-white transition-colors"
              >
                <Plus className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={(e) => e.stopPropagation()}
                className="w-8 h-8 rounded-full border-2 border-gray-500 flex items-center justify-center hover:border-white transition-colors"
              >
                <ThumbsUp className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/title/${movie.id}`);
                }}
                className="w-8 h-8 rounded-full border-2 border-gray-500 flex items-center justify-center hover:border-white transition-colors ml-auto"
              >
                <ChevronDown className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Movie Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-green-500 font-semibold">{movie.rating}</span>
                <span className="text-gray-400">{movie.year}</span>
                {movie.maturity && (
                  <span className="border border-gray-500 px-1 text-gray-400">
                    {movie.maturity}
                  </span>
                )}
                {movie.seasons && (
                  <span className="text-gray-400 text-xs">{movie.seasons}</span>
                )}
                {movie.duration && (
                  <span className="text-gray-400 text-xs">{movie.duration}</span>
                )}
              </div>
              <div className="text-xs text-gray-400">
                {movie.genre}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;

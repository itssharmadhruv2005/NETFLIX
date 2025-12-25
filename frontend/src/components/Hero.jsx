import React, { useState } from 'react';
import { Play, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = ({ content }) => {
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!content) return null;

  return (
    <div className="relative h-[85vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={content.backdrop}
          alt={content.title}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center px-4 md:px-12 lg:px-16">
        <div className="max-w-2xl space-y-6">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white drop-shadow-2xl">
            {content.title}
          </h1>

          {/* Meta Info */}
          <div className="flex items-center gap-4 text-sm md:text-base">
            <span className="text-green-500 font-semibold">{content.rating}</span>
            <span className="text-white">{content.year}</span>
            <span className="border border-gray-400 px-2 py-0.5 text-gray-300 text-xs">
              {content.maturity}
            </span>
            <span className="text-white">{content.seasons}</span>
          </div>

          {/* Description */}
          <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed max-w-xl drop-shadow-lg">
            {content.description}
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => navigate(`/watch/${content.id}`)}
              className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2.5 md:py-3 rounded font-semibold text-base md:text-lg hover:bg-white/90 transition-all duration-200 shadow-lg"
            >
              <Play className="w-5 h-5 md:w-6 md:h-6 fill-current" />
              Play
            </button>
            <button
              onClick={() => navigate(`/title/${content.id}`)}
              className="flex items-center gap-2 bg-gray-500/70 text-white px-6 md:px-8 py-2.5 md:py-3 rounded font-semibold text-base md:text-lg hover:bg-gray-500/50 transition-all duration-200 backdrop-blur-sm"
            >
              <Info className="w-5 h-5 md:w-6 md:h-6" />
              More Info
            </button>
          </div>

          {/* Genre */}
          <div className="pt-2">
            <span className="text-gray-300 text-sm">{content.genre}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

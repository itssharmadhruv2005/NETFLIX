import React, { useState } from 'react';
import Header from '../components/Header';
import { Play, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MyList = () => {
  const navigate = useNavigate();
  const [myList, setMyList] = useState([
    {
      id: 1,
      title: "Stranger Things",
      backdrop: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=1920&q=80",
      rating: "98% Match",
      year: 2023,
      maturity: "16+",
      seasons: "4 Seasons",
      genre: "Sci-Fi, Horror, Drama"
    },
    {
      id: 6,
      title: "Squid Game",
      backdrop: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1920&q=80",
      rating: "93% Match",
      year: 2023,
      maturity: "18+",
      seasons: "2 Seasons",
      genre: "Thriller, Drama"
    }
  ]);

  const removeFromList = (id) => {
    setMyList(myList.filter((item) => item.id !== id));
  };

  return (
    <div className="bg-[#141414] min-h-screen">
      <Header />
      <div className="pt-24 pb-12 px-4 md:px-12">
        <h1 className="text-white text-4xl font-bold mb-8">My List</h1>
        
        {myList.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">Your list is empty</p>
            <p className="text-gray-500 mt-2">Add shows and movies to your list to watch them later</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {myList.map((item) => (
              <div
                key={item.id}
                className="relative group cursor-pointer"
                onClick={() => navigate(`/title/${item.id}`)}
              >
                <div className="relative aspect-video rounded overflow-hidden">
                  <img
                    src={item.backdrop}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors">
                      <Play className="w-6 h-6 text-black fill-current" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromList(item.id);
                    }}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/90"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                <div className="mt-2">
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                    <span>{item.year}</span>
                    <span>•</span>
                    <span>{item.maturity}</span>
                    {item.seasons && (
                      <>
                        <span>•</span>
                        <span>{item.seasons}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyList;

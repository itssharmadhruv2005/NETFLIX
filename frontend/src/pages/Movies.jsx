import React from 'react';
import Header from '../components/Header';
import MovieRow from '../components/MovieRow';
import { mockMovies } from '../mock/mockData';

const Movies = () => {
  return (
    <div className="bg-[#141414] min-h-screen">
      <Header />
      <div className="pt-24 pb-12">
        <h1 className="text-white text-4xl font-bold px-4 md:px-12 mb-8">Movies</h1>
        <MovieRow title="Action" movies={mockMovies.action} />
        <MovieRow title="Popular Movies" movies={mockMovies.popular} />
        <MovieRow title="Top Rated" movies={mockMovies.topRated} />
      </div>
    </div>
  );
};

export default Movies;

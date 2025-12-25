import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import { mockMovies, heroContent } from '../mock/mockData';

const Home = () => {
  return (
    <div className="bg-[#141414] min-h-screen">
      <Header />
      <Hero content={heroContent} />
      <div className="relative -mt-32 z-10">
        <MovieRow title="Trending Now" movies={mockMovies.trending} />
        <MovieRow title="Popular on Netflix" movies={mockMovies.popular} />
        <MovieRow title="Top Rated" movies={mockMovies.topRated} />
        <MovieRow title="Action" movies={mockMovies.action} />
      </div>
      
      {/* Footer */}
      <footer className="bg-[#141414] text-gray-500 py-12 px-4 md:px-12 mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="space-y-3">
              <a href="#" className="block hover:underline text-sm">Audio Description</a>
              <a href="#" className="block hover:underline text-sm">Investor Relations</a>
              <a href="#" className="block hover:underline text-sm">Legal Notices</a>
            </div>
            <div className="space-y-3">
              <a href="#" className="block hover:underline text-sm">Help Center</a>
              <a href="#" className="block hover:underline text-sm">Jobs</a>
              <a href="#" className="block hover:underline text-sm">Cookie Preferences</a>
            </div>
            <div className="space-y-3">
              <a href="#" className="block hover:underline text-sm">Gift Cards</a>
              <a href="#" className="block hover:underline text-sm">Terms of Use</a>
              <a href="#" className="block hover:underline text-sm">Corporate Information</a>
            </div>
            <div className="space-y-3">
              <a href="#" className="block hover:underline text-sm">Media Center</a>
              <a href="#" className="block hover:underline text-sm">Privacy</a>
              <a href="#" className="block hover:underline text-sm">Contact Us</a>
            </div>
          </div>
          <p className="text-xs">© 2024 Netflix Clone</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

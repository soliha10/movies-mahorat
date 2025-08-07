import React, { useState, useEffect } from 'react';
import type { Movie } from './types';
import { movies as movieData } from './movies';
import Header from './components/Header';
import MovieList from './components/MovieList';
import MovieModal from './components/MovieModal';


const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const filteredMovies = movieData.filter(
    movie =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movie.categories.some(category => category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      <Header
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <main className="container mx-auto p-4">
        <MovieList movies={filteredMovies} onMovieSelect={setSelectedMovie} />
      </main>
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
};

export default App;

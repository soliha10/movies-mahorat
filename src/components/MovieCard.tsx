import React from 'react';
import type { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onMovieSelect: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onMovieSelect }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
      <img
        src={movie.img_url}
        alt={movie.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2 truncate">{movie.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 h-10">
          {movie.categories.join(', ')}
        </p>
        <button
          onClick={() => onMovieSelect(movie)}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors duration-300"
        >
          Ko'proq ma'lumot
        </button>
      </div>
    </div>
  );
};

export default MovieCard;

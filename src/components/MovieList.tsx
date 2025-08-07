import React from 'react';
import type { Movie } from '../types';
import MovieCard from './MovieCard';

interface MovieListProps {
	movies: Movie[];
	onMovieSelect: (movie: Movie) => void;
}

const MovieList: React.FC<MovieListProps> = ({ movies, onMovieSelect }) => {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
			{movies.slice(1, 20).map((movie) => (
				<MovieCard
					key={movie.title}
					movie={movie}
					onMovieSelect={onMovieSelect}
				/>
			))}
		</div>
	);
};

export default MovieList;

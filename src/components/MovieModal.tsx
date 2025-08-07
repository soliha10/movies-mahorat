import React, { useState, useEffect } from 'react';
import type { Movie, Review } from '../types';

interface MovieModalProps {
	movie: Movie;
	onClose: () => void;
}

const Star: React.FC<{ filled: boolean; onClick: () => void }> = ({
	filled,
	onClick,
}) => (
	<span
		onClick={onClick}
		style={{
			cursor: 'pointer',
			color: filled ? 'gold' : 'gray',
			fontSize: '2rem',
		}}
	>
		★
	</span>
);

const MovieModal: React.FC<MovieModalProps> = ({ movie, onClose }) => {
	const [rating, setRating] = useState(0);
	const [comment, setComment] = useState('');

	useEffect(() => {
		const savedReview = localStorage.getItem(`review_${movie.imdb_id}`);
		if (savedReview) {
			const { rating: savedRating, comment: savedComment }: Review =
				JSON.parse(savedReview);
			setRating(savedRating);
			setComment(savedComment);
		}
	}, [movie.imdb_id]);

	const handleSave = () => {
		const review: Review = { imdb_id: movie.imdb_id, rating, comment };
		localStorage.setItem(`review_${movie.imdb_id}`, JSON.stringify(review));
		alert('Baho va izoh saqlandi!');
		onClose();
	};

	return (
		<div
			className='fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4 transition-opacity duration-300'
			onClick={onClose}
		>
			<div
				className='bg-white dark:bg-gray-900/95 dark:backdrop-blur-lg border border-transparent dark:border-gray-700/50 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden transform transition-all duration-300 scale-95'
				onClick={(e) => e.stopPropagation()}
			>
				<div className='relative flex-shrink-0'>
					<img
						src={movie.img_url}
						alt={movie.title}
						className='w-full h-64 object-cover'
					/>
					<button
						onClick={onClose}
						className='absolute top-3 right-3 bg-gray-800 bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition-colors'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							className='h-6 w-6'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M6 18L18 6M6 6l12 12'
							/>
						</svg>
					</button>
				</div>
				<div className='p-6 sm:p-8 flex-grow overflow-y-auto'>
					<h2 className='text-3xl font-extrabold mb-2 text-gray-900 dark:text-white'>
						{movie.title} ({movie.movie_year})
					</h2>
					<p className='text-gray-600 dark:text-gray-300 mb-4'>
						{movie.summary}
					</p>
					<div className='flex items-center mb-4'>
						<span className='font-bold mr-2 text-yellow-500'>IMDB:</span>
						<span className='text-lg font-semibold text-gray-800 dark:text-gray-200'>
							{movie.imdb_rating} / 10
						</span>
					</div>
					<div className='mb-4'>
						<h3 className='text-xl font-bold mb-2 text-gray-900 dark:text-white'>
							Baho bering
						</h3>
						<div className='flex'>
							{[1, 2, 3, 4, 5].map((star) => (
								<Star
									key={star}
									filled={star <= rating}
									onClick={() => setRating(star)}
								/>
							))}
						</div>
					</div>
					<div className='mb-6'>
						<h3 className='text-xl font-bold mb-2 text-gray-900 dark:text-white'>
							Izoh qoldiring
						</h3>
						<textarea
							value={comment}
							onChange={(e) => setComment(e.target.value)}
							className='w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
							rows={4}
							placeholder="O'z fikringizni yozing..."
						></textarea>
					</div>
					<button
						onClick={handleSave}
						className='w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
					>
						Saqlash
					</button>
				</div>
			</div>
		</div>
	);
};

export default MovieModal;

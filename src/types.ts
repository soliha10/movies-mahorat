export interface Movie {
  title: string;
  fulltitle: string;
  movie_year: number;
  categories: string[];
  summary: string;
  img_url: string;
  imdb_id: string;
  imdb_rating: number;
  runtime: number;
  language: string;
  youtube_id: string;
  movie_frame: string;
  imdb_link: string;
}

export interface Review {
  imdb_id: string;
  rating: number;
  comment: string;
}
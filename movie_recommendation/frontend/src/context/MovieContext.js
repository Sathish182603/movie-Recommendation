import React, { createContext, useContext, useState } from 'react';

const MovieContext = createContext();

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovieContext must be used within a MovieProvider');
  }
  return context;
};

export const MovieProvider = ({ children }) => {
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);

  const genres = [
    { id: 'all', name: 'All' },
    { id: 'action', name: 'Action' },
    { id: 'comedy', name: 'Comedy' },
    { id: 'drama', name: 'Drama' },
    { id: 'horror', name: 'Horror' },
    { id: 'romance', name: 'Romance' },
    { id: 'sci-fi', name: 'Sci-Fi' },
    { id: 'thriller', name: 'Thriller' }
  ];

  const toggleFavorite = (movie) => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.id === movie.id);
      if (isFavorite) {
        return prev.filter(fav => fav.id !== movie.id);
      }
      return [...prev, movie];
    });
  };

  const toggleWatchlist = (movie) => {
    setWatchlist(prev => {
      const isInWatchlist = prev.some(watch => watch.id === movie.id);
      if (isInWatchlist) {
        return prev.filter(watch => watch.id !== movie.id);
      }
      return [...prev, movie];
    });
  };

  const value = {
    selectedGenre,
    setSelectedGenre,
    selectedMovie,
    setSelectedMovie,
    favorites,
    watchlist,
    genres,
    toggleFavorite,
    toggleWatchlist
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContext; 
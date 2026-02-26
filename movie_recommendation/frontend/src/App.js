import React, { useState } from 'react';
import styled from 'styled-components';
import { MovieProvider, useMovieContext } from './context/MovieContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieGrid from './components/MovieGrid';
import MovieModal from './components/MovieModal';
import GenreFilter from './components/GenreFilter';
import MovieRecommendations from './components/MovieRecommendations';
import Footer from './components/Footer';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.background};
  color: ${props => props.theme.text};
  transition: all 0.3s ease;
`;

const MainContent = styled.main`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const AppContent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { selectedMovie, setSelectedMovie } = useMovieContext();

  React.useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <LoadingScreen>
        <LoadingSpinner />
        <LoadingText>Loading Movies...</LoadingText>
      </LoadingScreen>
    );
  }

  const trendingMovies = [
    {
      id: 1,
      title: "The Last Adventure",
      image: "https://source.unsplash.com/random/500x750/?movie,adventure",
      rating: 4.5,
      year: 2023
    },
    {
      id: 2,
      title: "Beyond the Stars",
      image: "https://source.unsplash.com/random/500x750/?space,sci-fi",
      rating: 4.8,
      year: 2023
    },
    {
      id: 3,
      title: "The Hidden Truth",
      image: "https://source.unsplash.com/random/500x750/?mystery,thriller",
      rating: 4.2,
      year: 2023
    }
  ];

  const newReleases = [
    {
      id: 4,
      title: "Eternal Love",
      image: "https://source.unsplash.com/random/500x750/?romance,drama",
      rating: 4.7,
      year: 2023
    },
    {
      id: 5,
      title: "City of Dreams",
      image: "https://source.unsplash.com/random/500x750/?city,night",
      rating: 4.3,
      year: 2023
    },
    {
      id: 6,
      title: "The Lost Kingdom",
      image: "https://source.unsplash.com/random/500x750/?fantasy,castle",
      rating: 4.6,
      year: 2023
    }
  ];
  return (
    <AppContainer>
      <Navbar />
      <Hero />
      <MainContent>
        <GenreFilter />
        <MovieGrid onMovieSelect={setSelectedMovie} />
        <MovieRecommendations title="Trending Now" movies={trendingMovies} />
        <MovieRecommendations title="New Releases" movies={newReleases} />
      </MainContent>
      <Footer />
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </AppContainer>
  );
};

const App = () => {
  return (
    <MovieProvider>
      <AppContent />
    </MovieProvider>
  );
};

const LoadingScreen = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: ${props => props.theme.background};
`;
const LoadingSpinner = styled.div`
  width: 50px;
  height: 50px;
  border: 5px solid ${props => props.theme.primary};
  border-top: 5px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const LoadingText = styled.p`
  margin-top: 1rem;
  font-size: 1.2rem;
  color: ${props => props.theme.text};
`;

export default App; 
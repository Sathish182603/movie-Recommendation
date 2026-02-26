import React, { useState } from 'react';
import styled from 'styled-components';
import { FaStar, FaHeart, FaPlay } from 'react-icons/fa';
import { useMovieContext } from '../context/MovieContext';

const GridContainer = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 1.5rem;
  position: relative;
  padding-left: 1rem;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 4px;
    height: 70%;
    background-color: ${({ theme }) => theme.primary};
    border-radius: 2px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
  padding: 1rem 0;
`;

const MovieCard = styled.div`
  background-color: ${({ theme }) => theme.surface};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.cardShadow};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  cursor: pointer;

  &:hover {
    transform: translateY(-10px);
    box-shadow: ${({ theme }) => theme.hoverShadow};

    .overlay {
      opacity: 1;
    }

    img {
      transform: scale(1.1);
    }
  }
`;

const MovieImage = styled.div`
  position: relative;
  height: 350px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.2) 0%,
    rgba(0, 0, 0, 0.8) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
`;

const PlayButton = styled.button`
  background-color: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const MovieInfo = styled.div`
  padding: 1rem;
`;

const MovieTitle = styled.h3`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 0.5rem;
`;

const MovieMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.9rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #ffd700;
`;

const FavoriteButton = styled.button`
  background: none;
  border: none;
  color: ${({ isFavorite, theme }) => isFavorite ? theme.secondary : theme.textSecondary};
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.2);
  }
`;

const MovieGrid = ({ onMovieSelect }) => {
  const [favorites, setFavorites] = useState({});
  const { selectedGenre } = useMovieContext();

  const movies = [
    {
      id: 1,
      title: "The Last Adventure",
      image: "https://source.unsplash.com/random/500x750/?movie,adventure",
      backdrop: "https://source.unsplash.com/random/1920x1080/?adventure",
      rating: 4.5,
      year: 2023,
      duration: "2h 15m",
      description: "An epic journey through uncharted territories where danger and wonder await at every turn.",
      genre: "action",
      cast: [
        {
          name: "John Smith",
          role: "Lead Actor",
          image: "https://source.unsplash.com/random/100x100/?portrait,man"
        },
        {
          name: "Emma Johnson",
          role: "Lead Actress",
          image: "https://source.unsplash.com/random/100x100/?portrait,woman"
        }
      ]
    },
    {
      id: 2,
      title: "Beyond the Stars",
      image: "https://source.unsplash.com/random/500x750/?space,sci-fi",
      backdrop: "https://source.unsplash.com/random/1920x1080/?space",
      rating: 4.8,
      year: 2023,
      duration: "2h 30m",
      description: "A thrilling space odyssey that will take you to the farthest reaches of the universe.",
      genre: "sci-fi",
      cast: [
        {
          name: "David Chen",
          role: "Captain",
          image: "https://source.unsplash.com/random/100x100/?portrait,asian"
        },
        {
          name: "Sarah Williams",
          role: "Scientist",
          image: "https://source.unsplash.com/random/100x100/?portrait,woman"
        }
      ]
    },
    {
      id: 3,
      title: "The Hidden Truth",
      image: "https://source.unsplash.com/random/500x750/?mystery,thriller",
      backdrop: "https://source.unsplash.com/random/1920x1080/?mystery",
      rating: 4.2,
      year: 2023,
      duration: "1h 55m",
      description: "A gripping mystery that will keep you guessing until the very end.",
      genre: "thriller",
      cast: [
        {
          name: "Michael Brown",
          role: "Detective",
          image: "https://source.unsplash.com/random/100x100/?portrait,man"
        },
        {
          name: "Lisa Anderson",
          role: "Journalist",
          image: "https://source.unsplash.com/random/100x100/?portrait,woman"
        }
      ]
    },
    {
      id: 4,
      title: "Eternal Love",
      image: "https://source.unsplash.com/random/500x750/?romance,drama",
      backdrop: "https://source.unsplash.com/random/1920x1080/?romance",
      rating: 4.7,
      year: 2023,
      duration: "2h 5m",
      description: "A timeless love story that transcends boundaries and captures hearts.",
      genre: "romance",
      cast: [
        {
          name: "James Wilson",
          role: "Male Lead",
          image: "https://source.unsplash.com/random/100x100/?portrait,man"
        },
        {
          name: "Maria Garcia",
          role: "Female Lead",
          image: "https://source.unsplash.com/random/100x100/?portrait,woman"
        }
      ]
    }
  ];

  const filteredMovies = selectedGenre === 'all'
    ? movies
    : movies.filter(movie => movie.genre === selectedGenre);

  const toggleFavorite = (id) => {
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <GridContainer>
      <SectionTitle>Featured Movies</SectionTitle>
      <Grid>
        {filteredMovies.map(movie => (
          <MovieCard key={movie.id} onClick={() => onMovieSelect(movie)}>
            <MovieImage>
              <img src={movie.image} alt={movie.title} />
              <Overlay className="overlay">
                <PlayButton>
                  <FaPlay />
                </PlayButton>
              </Overlay>
            </MovieImage>
            <MovieInfo>
              <MovieTitle>{movie.title}</MovieTitle>
              <MovieMeta>
                <Rating>
                  <FaStar />
                  {movie.rating}
                </Rating>
                <span>{movie.year}</span>
                <FavoriteButton
                  isFavorite={favorites[movie.id]}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(movie.id);
                  }}
                >
                  <FaHeart />
                </FavoriteButton>
              </MovieMeta>
            </MovieInfo>
          </MovieCard>
        ))}
      </Grid>
    </GridContainer>
  );
};

export default MovieGrid; 
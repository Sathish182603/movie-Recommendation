import React from 'react';
import styled from 'styled-components';
import { useMovieContext } from '../context/MovieContext';

const FilterContainer = styled.div`
  margin: 2rem 0;
  padding: 0 1rem;
`;

const FilterTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  margin-bottom: 1rem;
  font-size: 1.2rem;
`;

const GenreList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
`;

const GenreButton = styled.button`
  padding: 0.6rem 1.2rem;
  border: 2px solid ${({ theme, isActive }) => isActive ? theme.primary : theme.border};
  border-radius: 20px;
  background-color: ${({ theme, isActive }) => isActive ? theme.primary : 'transparent'};
  color: ${({ theme, isActive }) => isActive ? 'white' : theme.text};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background-color: ${({ theme }) => theme.primary}33;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.3s ease, height 0.3s ease;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

    &::before {
      width: 150%;
      height: 150%;
    }
  }

  &:active {
    transform: translateY(0);
  }
`;

const GenreFilter = () => {
  const { genres, selectedGenre, setSelectedGenre } = useMovieContext();

  return (
    <FilterContainer>
      <FilterTitle>Filter by Genre</FilterTitle>
      <GenreList>
        {genres.map(genre => (
          <GenreButton
            key={genre.id}
            isActive={selectedGenre === genre.id}
            onClick={() => setSelectedGenre(genre.id)}
          >
            {genre.name}
          </GenreButton>
        ))}
      </GenreList>
    </FilterContainer>
  );
};

export default GenreFilter; 
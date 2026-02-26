import React, { useRef } from 'react';
import styled from 'styled-components';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Container = styled.div`
  margin: 3rem 0;
  padding: 0 1rem;
  position: relative;
`;

const Title = styled.h2`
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

const ScrollContainer = styled.div`
  position: relative;
  overflow: hidden;
  padding: 1rem 0;
`;

const ScrollContent = styled.div`
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 1rem 0;
  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const MovieCard = styled.div`
  min-width: 200px;
  background-color: ${({ theme }) => theme.surface};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.cardShadow};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-10px);
    box-shadow: ${({ theme }) => theme.hoverShadow};
  }
`;

const MovieImage = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
`;

const MovieInfo = styled.div`
  padding: 1rem;
`;

const MovieTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const MovieMeta = styled.div`
  display: flex;
  justify-content: space-between;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.9rem;
`;

const ScrollButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: ${({ theme }) => theme.surface};
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  z-index: 1;

  &:hover {
    background-color: ${({ theme }) => theme.primary};
    color: white;
  }

  &.left {
    left: 0;
  }

  &.right {
    right: 0;
  }
`;

const MovieRecommendations = ({ title, movies }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <Container>
      <Title>{title}</Title>
      <ScrollContainer>
        <ScrollButton className="left" onClick={() => scroll('left')}>
          <FaChevronLeft />
        </ScrollButton>
        <ScrollContent ref={scrollRef}>
          {movies.map((movie) => (
            <MovieCard key={movie.id}>
              <MovieImage src={movie.image} alt={movie.title} />
              <MovieInfo>
                <MovieTitle>{movie.title}</MovieTitle>
                <MovieMeta>
                  <span>{movie.year}</span>
                  <span>{movie.rating} ★</span>
                </MovieMeta>
              </MovieInfo>
            </MovieCard>
          ))}
        </ScrollContent>
        <ScrollButton className="right" onClick={() => scroll('right')}>
          <FaChevronRight />
        </ScrollButton>
      </ScrollContainer>
    </Container>
  );
};

export default MovieRecommendations; 
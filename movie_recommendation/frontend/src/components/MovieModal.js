import React from 'react';
import styled from 'styled-components';
import { FaTimes, FaStar, FaHeart, FaPlay, FaClock, FaCalendar } from 'react-icons/fa';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  opacity: 0;
  animation: fadeIn 0.3s ease forwards;

  @keyframes fadeIn {
    to {
      opacity: 1;
    }
  }
`;

const ModalContent = styled.div`
  background-color: ${({ theme }) => theme.surface};
  border-radius: 12px;
  width: 90%;
  max-width: 1000px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  transform: translateY(20px);
  animation: slideUp 0.3s ease forwards;

  @keyframes slideUp {
    to {
      transform: translateY(0);
    }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 1;
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(90deg);
  }
`;

const ModalHeader = styled.div`
  position: relative;
  height: 400px;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(to bottom, transparent, ${({ theme }) => theme.surface});
  }
`;

const BackdropImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const MovieInfo = styled.div`
  padding: 2rem;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 1rem;
`;

const MetaInfo = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.textSecondary};
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Description = styled.p`
  color: ${({ theme }) => theme.text};
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const Button = styled.button`
  padding: 0.8rem 2rem;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: transform 0.3s ease, background-color 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const PlayButton = styled(Button)`
  background-color: ${({ theme }) => theme.primary};
  color: white;

  &:hover {
    background-color: ${({ theme }) => theme.primary}dd;
  }
`;

const FavoriteButton = styled(Button)`
  background-color: ${({ theme, isFavorite }) => isFavorite ? theme.secondary : theme.surface};
  color: ${({ theme, isFavorite }) => isFavorite ? 'white' : theme.text};
  border: 1px solid ${({ theme }) => theme.border};

  &:hover {
    background-color: ${({ theme, isFavorite }) => isFavorite ? theme.secondary : theme.surface};
  }
`;

const CastSection = styled.div`
  margin-top: 2rem;
`;

const CastTitle = styled.h3`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.text};
  margin-bottom: 1rem;
`;

const CastGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
`;

const CastMember = styled.div`
  text-align: center;
`;

const CastImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 0.5rem;
`;

const CastName = styled.p`
  color: ${({ theme }) => theme.text};
  font-weight: 500;
`;

const CastRole = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.9rem;
`;

const MovieModal = ({ movie, onClose, isFavorite, onToggleFavorite }) => {
  if (!movie) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <FaTimes />
        </CloseButton>
        <ModalHeader>
          <BackdropImage src={movie.backdrop} alt={movie.title} />
        </ModalHeader>
        <MovieInfo>
          <Title>{movie.title}</Title>
          <MetaInfo>
            <MetaItem>
              <FaStar color="#ffd700" />
              {movie.rating}
            </MetaItem>
            <MetaItem>
              <FaClock />
              {movie.duration}
            </MetaItem>
            <MetaItem>
              <FaCalendar />
              {movie.year}
            </MetaItem>
          </MetaInfo>
          <Description>{movie.description}</Description>
          <ActionButtons>
            <PlayButton>
              <FaPlay /> Watch Now
            </PlayButton>
            <FavoriteButton isFavorite={isFavorite} onClick={onToggleFavorite}>
              <FaHeart /> {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </FavoriteButton>
          </ActionButtons>
          <CastSection>
            <CastTitle>Cast</CastTitle>
            <CastGrid>
              {movie.cast?.map((member, index) => (
                <CastMember key={index}>
                  <CastImage src={member.image} alt={member.name} />
                  <CastName>{member.name}</CastName>
                  <CastRole>{member.role}</CastRole>
                </CastMember>
              ))}
            </CastGrid>
          </CastSection>
        </MovieInfo>
      </ModalContent>
    </ModalOverlay>
  );
};

export default MovieModal; 
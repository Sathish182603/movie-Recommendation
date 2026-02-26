import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';

const HeroContainer = styled.div`
  height: 80vh;
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.4) 0%,
    rgba(0, 0, 0, 0.8) 100%
  );
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${props => props.background});
  background-size: cover;
  background-position: center;
  transition: opacity 0.5s ease;
  opacity: ${props => props.isVisible ? 1 : 0};
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: white;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease forwards;

  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const Description = styled.p`
  font-size: 1.2rem;
  max-width: 600px;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease 0.2s forwards;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease 0.4s forwards;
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
  background-color: white;
  color: black;

  &:hover {
    background-color: #f0f0f0;
  }
`;

const InfoButton = styled(Button)`
  background-color: rgba(255, 255, 255, 0.2);
  color: white;

  &:hover {
    background-color: rgba(255, 255, 255, 0.3);
  }
`;

const Hero = () => {
  const [currentMovie, setCurrentMovie] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const featuredMovies = [
    {
      title: "The Last Adventure",
      description: "An epic journey through uncharted territories where danger and wonder await at every turn.",
      background: "https://source.unsplash.com/random/1920x1080/?movie,cinema"
    },
    {
      title: "Beyond the Stars",
      description: "A thrilling space odyssey that will take you to the farthest reaches of the universe.",
      background: "https://source.unsplash.com/random/1920x1080/?space,galaxy"
    },
    {
      title: "The Hidden Truth",
      description: "A gripping mystery that will keep you guessing until the very end.",
      background: "https://source.unsplash.com/random/1920x1080/?mystery,dark"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentMovie((prev) => (prev + 1) % featuredMovies.length);
        setIsVisible(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <HeroContainer>
      <HeroBackground
        background={featuredMovies[currentMovie].background}
        isVisible={isVisible}
      />
      <HeroContent>
        <Title>{featuredMovies[currentMovie].title}</Title>
        <Description>{featuredMovies[currentMovie].description}</Description>
        <ButtonGroup>
          <PlayButton>
            <FaPlay /> Watch Now
          </PlayButton>
          <InfoButton>
            <FaInfoCircle /> More Info
          </InfoButton>
        </ButtonGroup>
      </HeroContent>
    </HeroContainer>
  );
};

export default Hero; 
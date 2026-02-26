import React from 'react';
import styled from 'styled-components';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background-color: ${({ theme }) => theme.surface};
  padding: 4rem 2rem 2rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FooterTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 1.2rem;
  margin-bottom: 1rem;
  position: relative;
  padding-bottom: 0.5rem;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 30px;
    height: 2px;
    background-color: ${({ theme }) => theme.primary};
  }
`;

const FooterLink = styled.a`
  color: ${({ theme }) => theme.textSecondary};
  text-decoration: none;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 1.5rem;
  transition: color 0.3s ease, transform 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
    transform: translateY(-3px);
  }
`;

const Copyright = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.textSecondary};
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <FooterTitle>MovieFlix</FooterTitle>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            Your ultimate destination for discovering and enjoying the best movies from around the world.
          </p>
          <SocialLinks>
            <SocialLink href="#" aria-label="Facebook">
              <FaFacebook />
            </SocialLink>
            <SocialLink href="#" aria-label="Twitter">
              <FaTwitter />
            </SocialLink>
            <SocialLink href="#" aria-label="Instagram">
              <FaInstagram />
            </SocialLink>
            <SocialLink href="#" aria-label="YouTube">
              <FaYoutube />
            </SocialLink>
          </SocialLinks>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Quick Links</FooterTitle>
          <FooterLink href="#home">Home</FooterLink>
          <FooterLink href="#trending">Trending</FooterLink>
          <FooterLink href="#categories">Categories</FooterLink>
          <FooterLink href="#new-releases">New Releases</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Categories</FooterTitle>
          <FooterLink href="#action">Action</FooterLink>
          <FooterLink href="#comedy">Comedy</FooterLink>
          <FooterLink href="#drama">Drama</FooterLink>
          <FooterLink href="#sci-fi">Sci-Fi</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Support</FooterTitle>
          <FooterLink href="#help">Help Center</FooterLink>
          <FooterLink href="#terms">Terms of Use</FooterLink>
          <FooterLink href="#privacy">Privacy Policy</FooterLink>
          <FooterLink href="#contact">Contact Us</FooterLink>
        </FooterSection>
      </FooterContent>

      <Copyright>
        <p>&copy; 2024 MovieFlix. All rights reserved.</p>
      </Copyright>
    </FooterContainer>
  );
};

export default Footer; 
import React, { useState } from 'react';
import styled from 'styled-components';
import { FaMoon, FaSun, FaSearch, FaBars, FaTimes } from 'react-icons/fa';

const Nav = styled.nav`
  background-color: ${({ theme }) => theme.surface};
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  color: ${({ theme }) => theme.primary};
  font-size: 1.5rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: ${({ theme }) => theme.surface};
    padding: 1rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
`;

const NavLink = styled.a`
  color: ${({ theme }) => theme.text};
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background-color: ${({ theme }) => theme.background};
  border-radius: 20px;
  padding: 0.5rem 1rem;
  margin: 0 1rem;
`;

const SearchInput = styled.input`
  border: none;
  background: none;
  outline: none;
  color: ${({ theme }) => theme.text};
  width: 200px;
  font-size: 0.9rem;

  &::placeholder {
    color: ${({ theme }) => theme.textSecondary};
  }
`;

const ThemeToggle = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  font-size: 1.2rem;
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(30deg);
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Nav>
      <NavContainer>
        <Logo>MovieFlix</Logo>
        <MobileMenuButton onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </MobileMenuButton>
        <NavLinks isOpen={isOpen}>
          <NavLink href="#home">Home</NavLink>
          <NavLink href="#trending">Trending</NavLink>
          <NavLink href="#categories">Categories</NavLink>
          <SearchBar>
            <FaSearch style={{ marginRight: '0.5rem', color: '#666' }} />
            <SearchInput placeholder="Search movies..." />
          </SearchBar>
          <ThemeToggle onClick={toggleTheme}>
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </ThemeToggle>
        </NavLinks>
      </NavContainer>
    </Nav>
  );
};

export default Navbar; 
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from './Hero';
import Navbar from './Navbar';
import SearchSection from './SearchSection';
import Recommendations from './Recommendations';
import Footer from './Footer';

const Home = ({ setIsAuthenticated }) => {
  const fullname = localStorage.getItem('fullname') || 'Guest';
  const email = localStorage.getItem('email') || 'Not Available';
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('fullname');
    localStorage.removeItem('email');
    setIsAuthenticated(false);
    navigate('/signin');
  };

  const handleLogin = () => {
    navigate('/signin');
  };

  const searchMovie = () => {
    if (query.trim()) {
      alert(`Searching for "${query}"...`);
    } else {
      alert('Please enter a movie name to search.');
    }
  };

  const styles = {
    heroContainer: {
      width: '100%',
      padding: '100px 20px 60px',
      textAlign: 'center',
      background: 'linear-gradient(to bottom right,rgb(0, 0, 0),rgb(0, 0, 0))',
      display: 'flex',
      justifyContent: 'center',
      marginTop: '980px', // Adjusted to account for the fixed navbar
      boxShadow: '0 8px 24px rgb(234, 136, 8)',
    },

    heroH1: {
      fontSize: '52px',
      color: '#ff6600',
      marginBottom: '20px',
      textShadow: '0 2px 15px rgba(255, 102, 0, 0.6)',
      letterSpacing: '2px',
    },

    heroP: {
      fontSize: '20px',
      color: '#eee',
      maxWidth: '700px',
      lineHeight: 1.8,
      margin: '0 auto',
      textShadow: '0 1px 8px rgba(0,0,0,0.6)',
    },

    searchContainer: {
      width: '100%',
      padding: '60px 20px',
      background: 'linear-gradient(to bottom right,rgb(0, 0, 0),rgb(0, 0, 0))',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center', // Center the text
      flexDirection: 'column',
      boxShadow: '0 8px 24px rgb(234, 136, 8)', // Stack items vertically
    },
    
    searchBar: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '20px', // Increased gap between elements
      flexWrap: 'wrap',
      marginTop: '60px',
    },

    input: {
      width: '100%',
      maxWidth: '320px',
      padding: '12px 20px',
      border: '1px solid rgb(237, 107, 15)',
      borderRadius: '30px',
      backgroundColor: 'rgba(3, 3, 3, 0.88)',
      color: '#fff',
      fontSize: '16px',
      outline: 'none',
      transition: '0.3s ease',
    },

    button: {
      backgroundColor: '#ff6600',
      color: '#fff',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '30px',
      fontWeight: 600,
      fontSize: '16px',
      cursor: 'pointer',
      boxShadow: '0 4px 10px rgba(7, 7, 7, 0.4)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      hover: {
        transform: 'scale(1.05)',
        boxShadow: '0 6px 14px rgba(0, 0, 0, 0.6)',
      },
    },

    recommendationsContainer: {
      width: '100%',
      padding: '60px 20px',
      background: 'linear-gradient(to bottom right,rgb(18, 17, 17),rgb(0, 0, 0))', // Gradient background
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column', // Stack items vertically
      textAlign: 'center',
      boxShadow: '0 8px 24px rgb(234, 136, 8)', // Subtle shadow for depth
    },
    
    recommendations: {
      width: '90%',
      maxWidth: '1200px',
      background: 'rgb(6, 6, 6)', // Darker background for contrast
      borderRadius: '20px', // Rounded corners
      padding: '40px',
      boxShadow: '0 8px 24px rgb(234, 136, 8)', // Strong shadow for depth
      backdropFilter: 'blur(10px)', // Blur effect for a modern look
      border: '1px solid rgba(246, 123, 8, 0.96)', // Subtle border
      transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth hover effect
      margin: '0 auto',
      textShadow: '0 2px 15px rgba(237, 104, 15, 0.6)',
      color: 'rgb(234, 136, 8)',
    },
    
    movieGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '24px', // Space between movie cards
      justifyContent: 'center',
      marginTop: '20px',
    },
    
    movieCard: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))', // Gradient background
      borderRadius: '16px',
      padding: '16px',
      textAlign: 'center',
      width: '200px',
      boxShadow: '0 6px 18px rgba(243, 150, 11, 0.94)', // Shadow for depth
      transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth hover effect
    
      // Hover effect
      ':hover': {
        transform: 'translateY(-10px)', // Lift the card on hover
        boxShadow: '0 12px 24px rgba(255, 153, 0, 0.93)', // Stronger shadow on hover
        background: 'linear-gradient(135deg, rgba(227, 135, 6, 0.93), rgba(246, 130, 6, 0.96))', // Brighter background on hover
      },
    },
    
    movieImg: {
      width: '100%',
      borderRadius: '12px',
      marginBottom: '12px',
      transition: 'transform 0.3s ease', // Smooth zoom effect
      boxShadow: '0 4px 10px rgba(243, 106, 8, 0.98)',
    
      // Hover effect
      ':hover': {
        transform: 'scale(1.05)', // Slightly enlarge the image on hover
        boxShadow: '0 4px 10px rgba(243, 106, 8, 0.98)', // Shadow on hover
      },
    },
    
    movieTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#fff',
      marginTop: '10px',
      textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)', // Subtle text shadow
    },
    
    movieDescription: {
      fontSize: '14px',
      color: '#ccc',
      marginTop: '8px',
      lineHeight: 1.6,
      textAlign: 'center',
    },

    section: {
      margin: '0 auto',
      padding: '30px 30px',
      background: 'rgba(0, 0, 0, 0.7)',
      borderRadius: '16px',
      width: '110%',
      maxWidth: '1000px',
      boxShadow: '0 8px 24px rgb(234, 136, 8)',
    },

    tip: {
      marginTop: '15px',
      fontSize: '14px',
      color: 'rgb(241, 238, 234)',
    },

    footerContainer: {
      width: '100%',
      padding: '40px 20px',
      background: 'linear-gradient(to bottom right,rgb(18, 17, 17),rgb(4, 4, 4))',
    },

    footer: {
      margin: '0 auto',
      width: '90%',
      padding: '20px',
      backgroundColor: 'rgba(7, 7, 7, 0.97)',
      borderRadius: '12px',
      textAlign: 'center',
      color: '#ccc',
      fontSize: '14px',
    },

    footerBtn: {
      background: 'none',
      border: 'none',
      color: '#ff6600',
      cursor: 'pointer',
      textDecoration: 'underline',
    },
  };

  return (
    <>
      <div style={styles.navbar}>
        <Navbar
          fullname={fullname}
          email={email}
          handleLogout={handleLogout}
          handleLogin={handleLogin}
          styles={styles}
        />
      </div>
      <div style={styles.heroContainer}>
        <Hero fullname={fullname} styles={styles} />
      </div>
      <div style={styles.searchContainer}>
        <SearchSection
          query={query}
          setQuery={setQuery}
          searchMovie={searchMovie}
          styles={styles}
        />
      </div>
      <div style={styles.recommendationsContainer}>
        <Recommendations styles={styles} />
      </div>
      <div style={styles.footerContainer}>
        <Footer styles={styles} />
      </div>
    </>
  );
};

export default Home;
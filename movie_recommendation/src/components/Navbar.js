import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ fullname, email, handleLogout, handleLogin }) => {
  const [hoveredButton, setHoveredButton] = useState(null); // Track which button is hovered
  const [activeButton, setActiveButton] = useState(null); // Track which button is active

    const styles = {
      navbar: {
        backgroundColor: 'rgba(0, 0, 0, 0.85)', // Sleek dark background
        backdropFilter: 'blur(10px)', // Blur effect for a modern look
        width: '100%',
        height: '40px', // Increased height for better spacing
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        padding: '0 0px', // Added padding for spacing
        gap: '20px', // Add spacing between buttons
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        boxShadow: '0 8px 20px rgba(248, 126, 4, 0.99)', // Stronger shadow for depth
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)', // Subtle border
      },
    
      navLink: (buttonName) => ({
        textDecoration: 'none',
        padding: '4px 8px', // Reduced padding for smaller buttons
        fontWeight: '300', // Bold text
        fontSize: '14px',
        letterSpacing: '2px', // Slightly increased letter spacing
        borderRadius: '40px', // Fully rounded buttons
        background:
          hoveredButton === buttonName
            ? 'linear-gradient(135deg,rgb(238, 118, 12),rgb(225, 77, 3))' // Darker gradient on hover
            : 'linear-gradient(135deg,rgb(9, 9, 9),rgb(5, 5, 5))', // Default gradient
        color: '#fff', // White text color
        border: 'none', // Remove border
        boxShadow:
          hoveredButton === buttonName
            ? '0 8px 20px rgba(11, 11, 11, 0.7)' // Add stronger shadow on hover
            : '0 6px 15px rgba(0, 0, 0, 0.5)', // Default shadow
        cursor: 'pointer',
        transition: 'all 0.3s ease-in-out', // Smooth hover effect
        backdropFilter: 'blur(1px)',
        transform: activeButton === buttonName ? 'scale(0.95)' : 'scale(1)', // Shrink on active
      }),
    };

  return (
    <div style={{ width: '100%' }}>
      <div className="navbar" style={styles.navbar}>
        {fullname && email ? (
          <>
            <Link
              to="/profile"
              style={styles.navLink('profile')}
              onMouseEnter={() => setHoveredButton('profile')}
              onMouseLeave={() => setHoveredButton(null)}
              onMouseDown={() => setActiveButton('profile')}
              onMouseUp={() => setActiveButton(null)}
            >
              Profile
            </Link>
            <button
              style={styles.navLink('logout')}
              onClick={handleLogout}
              onMouseEnter={() => setHoveredButton('logout')}
              onMouseLeave={() => setHoveredButton(null)}
              onMouseDown={() => setActiveButton('logout')}
              onMouseUp={() => setActiveButton(null)}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            style={styles.navLink('login')}
            onClick={handleLogin}
            onMouseEnter={() => setHoveredButton('login')}
            onMouseLeave={() => setHoveredButton(null)}
            onMouseDown={() => setActiveButton('login')}
            onMouseUp={() => setActiveButton(null)}
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
import React from 'react';
import { useLocation } from 'react-router-dom';

const RecommendationsPage = () => {
  const location = useLocation();
  const { recommendations } = location.state || { recommendations: [] };

  // Define styles as a JavaScript object
  const styles = {
    container: {
      padding: '20px',
      maxWidth: '800px',
      margin: '0 auto',
      fontFamily: 'Poppins, sans-serif',
      overflowY: 'auto', // Enable vertical scrolling
      maxHeight: '90vh', // Limit height to fit within the viewport
      boxSizing: 'border-box',
    },
    heading: {
      textAlign: 'center',
      color:'rgb(232, 116, 7)',
      marginBottom: '20px',
    },
    list: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    listItem: {
      marginBottom: '20px',
      padding: '15px',
      background: '#ffffff',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(255, 7, 7, 0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    },
    listItemHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 8px 20px rgba(245, 114, 14, 0.96)',
    },
    title: {
      color:'rgb(232, 116, 7)',
      marginBottom: '10px',
    },
    text: {
      margin: '5px 0',
      color: '#555',
    },
    strong: {
      color:'rgb(8, 8, 8)',
    },
    noRecommendations: {
      textAlign: 'center',
      color: '#e74c3c',
      fontSize: '18px',
      fontWeight: 'bold',
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Movie Recommendations</h1>
      {recommendations.length > 0 ? (
        <ul style={styles.list}>
          {recommendations.map((movie, index) => (
            <li
              key={index}
              style={styles.listItem}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = styles.listItemHover.transform;
                e.currentTarget.style.boxShadow = styles.listItemHover.boxShadow;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '';
              }}
            >
              <h2 style={styles.title}>{movie.title}</h2>
              <p style={styles.text}>
                <strong style={styles.strong}>Director:</strong> {movie.director || 'N/A'}
              </p>
              <p style={styles.text}>
                <strong style={styles.strong}>Genre:</strong> {movie.genre || 'N/A'}
              </p>
              <p style={styles.text}>
                <strong style={styles.strong}>Rating:</strong> {movie.rating || 'N/A'}
              </p>
              {movie.platforms && movie.platforms.length > 0 && (
                <p style={styles.text}>
                  <strong style={styles.strong}>Available On:</strong> {movie.platforms.join(', ')}
                </p>
              )}
              {movie.overview && (
                <p style={{ ...styles.text, fontStyle: 'italic',color:'rgb(232, 116, 7)'}}>
                  <strong style={styles.strong}>Overview:</strong> {movie.overview}
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p style={styles.noRecommendations}>No recommendations available.</p>
      )}
    </div>
  );
};

export default RecommendationsPage;
import React, { useState } from 'react';

const Recommendations = ({ styles }) => {
  const movies = [
    {
      title: "Inception",
      desc: "A mind-bending thriller by Christopher Nolan.",
      img: "https://miro.medium.com/v2/resize:fit:1000/0*LbmtF6wuy6d2BV7v.jpg",
      director: "Christopher Nolan",
      rating: 8.8,
      genre: "Action, Sci-Fi",
      year: 2010,
    },
    {
      title: "Interstellar",
      desc: "An epic journey through space and time.",
      img: "https://i1.sndcdn.com/artworks-M6Y7GE7IbgfR98ka-UzOgag-t500x500.jpg",
      director: "Christopher Nolan",
      rating: 8.6,
      genre: "Adventure, Drama, Sci-Fi",
      year: 2014,
    },
    {
      title: "The Dark Knight",
      desc: "A gritty and intense superhero masterpiece.",
      img: "https://i.redd.it/z19ndjd7m2ac1.jpeg",
      director: "Christopher Nolan",
      rating: 9.0,
      genre: "Action, Crime, Drama",
      year: 2008,
    },
    {
      title: "Parasite",
      desc: "A darkly comedic thriller about class struggle.",
      img: "https://lostinnoir.com/wp-content/uploads/2021/07/Parasite-724x1024.jpg",
      director: "Bong Joon-ho",
      rating: 8.6,
      genre: "Comedy, Drama, Thriller",
      year: 2019,
    },
    {
      title: "The Matrix",
      desc: "A revolutionary sci-fi action film.",
      img: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg",
      director: "The Wachowskis",
      rating: 8.7,
      genre: "Action, Sci-Fi",
      year: 1999,
    },
    {
      title: "Avengers: Endgame",
      desc: "The epic conclusion to the Marvel saga.",
      img: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg",
      director: "Anthony Russo, Joe Russo",
      rating: 8.4,
      genre: "Action, Adventure, Drama",
      year: 2019,
    },
  ];

  const [selectedMovie, setSelectedMovie] = useState(null); // State to store the selected movie

  const updatedStyles = {
    ...styles,
    movieCard: {
      cursor: 'pointer',
      textAlign: 'center',
      marginBottom: '20px',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth transition
    },
    movieCardHover: {
      transform: 'scale(1.1)', // Enlarge the card
      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)', // Add shadow
    },
    movieImg: {
      width: '75px',
      height: '100px',
      borderRadius: '8px',
      objectFit: 'cover',
      marginBottom: '10px',
    },
    modal: {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      background: 'rgba(12, 12, 12, 0.98)',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(240, 85, 2, 0.96)',
      zIndex: 1000,
      width: '90%',
      maxWidth: '500px',
      color: 'rgba(251, 249, 249, 0.98)',
    },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.5)',
      zIndex: 999,
    },
    closeButton: {
      marginTop: '10px',
      padding: '10px 20px',
      backgroundColor: 'rgba(249, 249, 249, 0.5)', // Custom button color
      color: 'rgba(223, 213, 213, 0.5)',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'background-color 0.3s ease',
    },
    closeButtonHover: {
      backgroundColor: 'rgba(244, 236, 236, 0.5)', // Hover color
    },
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie); // Set the selected movie

    // Save the clicked movie to history in localStorage
    const history = JSON.parse(localStorage.getItem('movieHistory')) || [];
    history.push({
      title: movie.title,
      director: movie.director,
      rating: movie.rating,
      genre: movie.genre,
      year: movie.year,
      date: new Date().toLocaleString(), // Add timestamp
    });
    localStorage.setItem('movieHistory', JSON.stringify(history));
  };

  const closeModal = () => {
    setSelectedMovie(null); // Clear the selected movie
  };

  return (
    <div style={{ width: '100%' }}>
      <div className="recommendations" style={updatedStyles.recommendations}>
        <h2>Recommended for You</h2>
        <div className="movie-grid" style={updatedStyles.movieGrid}>
          {movies.map((movie, index) => (
            <div
              key={index}
              style={updatedStyles.movieCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = updatedStyles.movieCardHover.transform;
                e.currentTarget.style.boxShadow = updatedStyles.movieCardHover.boxShadow;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '';
              }}
              onClick={() => handleMovieClick(movie)} // Handle movie click
            >
              <img
                src={movie.img}
                alt={movie.title}
                style={updatedStyles.movieImg}
              />
              <h3 style={{ color: 'rgba(255, 243, 243, 0.5)' }}>{movie.title}</h3>
              <p style={{ color: 'rgba(204, 197, 197, 0.5)', fontSize: '14px' }}>{movie.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for displaying movie details */}
      {selectedMovie && (
        <>
          <div style={updatedStyles.overlay} onClick={closeModal}></div>
          <div style={updatedStyles.modal}>
            <h2>{selectedMovie.title}</h2>
            <p>
              <strong>Director:</strong> {selectedMovie.director}
            </p>
            <p>
              <strong>Rating:</strong> {selectedMovie.rating}
            </p>
            <p>
              <strong>Genre:</strong> {selectedMovie.genre}
            </p>
            <p>
              <strong>Year:</strong> {selectedMovie.year}
            </p>
            <button onClick={closeModal} style={{ marginTop: '10px' }}>
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Recommendations;
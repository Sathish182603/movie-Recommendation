import React from 'react';
import { useNavigate } from 'react-router-dom';

const SearchSection = ({ query, setQuery, searchMovie, styles }) => {
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim() === '') {
      alert('Please enter a search query.');
      return;
    }

    // Save the search query to localStorage
    const searchHistory = JSON.parse(localStorage.getItem('searchHistory')) || [];
    searchHistory.push({ query, date: new Date().toLocaleString() });
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));

    searchMovie();

    // Example recommendations with genres and ratings
    const movieRecommendations = [
      // English Movies
      { title: 'Inception', director: 'Christopher Nolan', genre: 'action', rating: 8.8 },
      { title: 'The Dark Knight', director: 'Christopher Nolan', genre: 'action', rating: 9.0 },
      { title: 'Interstellar', director: 'Christopher Nolan', genre: 'drama', rating: 8.6 },
      { title: 'The Matrix', director: 'The Wachowskis', genre: 'action', rating: 8.7 },
      { title: 'Pulp Fiction', director: 'Quentin Tarantino', genre: 'comedy', rating: 8.9 },
      { title: 'Titanic', director: 'James Cameron', genre: 'love', rating: 7.9 },
      { title: 'The Notebook', director: 'Nick Cassavetes', genre: 'love', rating: 7.8 },
      { title: 'Inside Out', director: 'Pete Docter', genre: 'comedy', rating: 8.1 },
      { title: 'Schindler’s List', director: 'Steven Spielberg', genre: 'sad', rating: 9.0 },
      { title: 'The Pursuit of Happyness', director: 'Gabriele Muccino', genre: 'sad', rating: 8.0 },
      
      // Tamil Movies
      { title: '96', director: 'C. Prem Kumar', genre: 'love', rating: 8.6 },
      { title: 'Vikram Vedha', director: 'Pushkar-Gayathri', genre: 'action', rating: 8.4 },
      { title: 'Super Deluxe', director: 'Thiagarajan Kumararaja', genre: 'drama', rating: 8.4 },
      { title: 'Kaaka Muttai', director: 'M. Manikandan', genre: 'comedy', rating: 8.4 },
      { title: 'Soorarai Pottru', director: 'Sudha Kongara', genre: 'drama', rating: 8.7 },
      { title: 'Alaipayuthey', director: 'Mani Ratnam', genre: 'love', rating: 8.3 },
      { title: 'Thalapathi', director: 'Mani Ratnam', genre: 'drama', rating: 8.5 },
      { title: 'Anbe Sivam', director: 'Sundar C.', genre: 'comedy', rating: 8.7 },
      { title: 'Vaaranam Aayiram', director: 'Gautham Menon', genre: 'love', rating: 8.1 },
      { title: 'Kannathil Muthamittal', director: 'Mani Ratnam', genre: 'sad', rating: 8.5 },
      { title: 'Sillu Karupatti', director: 'Halitha Shameem', genre: 'love', rating: 8.2 },
      { title: 'Pariyerum Perumal', director: 'Mari Selvaraj', genre: 'drama', rating: 8.8 },
      { title: 'Pithamagan', director: 'Bala', genre: 'sad', rating: 8.3 },
      { title: 'Karnan', director: 'Mari Selvaraj', genre: 'drama', rating: 8.4 },
      { title: 'Ratsasan', director: 'Ram Kumar', genre: 'thriller', rating: 8.4 },
      { title: 'Jigarthanda', director: 'Karthik Subbaraj', genre: 'comedy', rating: 8.3 },
      { title: 'Mahanadhi', director: 'Santhana Bharathi', genre: 'sad', rating: 8.6 },
      { title: 'Kadhal', director: 'Balaji Sakthivel', genre: 'love', rating: 8.0 },
      { title: 'Iruvar', director: 'Mani Ratnam', genre: 'drama', rating: 8.5 },
      { title: 'Dasavatharam', director: 'K. S. Ravikumar', genre: 'action', rating: 7.9 },
      { title: 'Vettaiyaadu Vilaiyaadu', director: 'Gautham Menon', genre: 'thriller', rating: 8.1 },
      { title: 'Mozhi', director: 'Radha Mohan', genre: 'comedy', rating: 8.1 },
      { title: 'Deiva Thirumagal', director: 'A. L. Vijay', genre: 'sad', rating: 8.2 },
    ];

    // Filter recommendations based on the query (case-insensitive)
    const filteredRecommendations = movieRecommendations.filter((movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase()) || // Match title
      movie.director.toLowerCase().includes(query.toLowerCase()) || // Match director
      movie.genre.toLowerCase().includes(query.toLowerCase()) // Match genre
    );

    // Navigate to the recommendations page with the filtered recommendations
    navigate('/recommendations', { state: { recommendations: filteredRecommendations } });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch(); // Trigger search when Enter is pressed
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <div className="search-section" style={styles.section}>
        <h2>Find Your Next Favorite Movie</h2>
        <div style={styles.searchBar}>
          <i role="img" aria-label="movie-icon">🎥</i>
          <input
            type="text"
            placeholder="Search for a movie, genre (e.g., comedy, drama, action, love, sad), or director..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown} // Listen for Enter key press
            style={styles.input}
          />
          <button onClick={handleSearch} style={styles.button}>Search</button>
        </div>
        <p style={styles.tip}>Tip: Try searching for "comedy," "Mani Ratnam," or "96"</p>
      </div>
    </div>
  );
};
export default SearchSection;
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Home from './components/Home';
import Profile from './components/Profile';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import SearchSection from './components/SearchSection';
import RecommendationsPage from './components/RecommendationsPage';
import History from './components/History'; // Import the History component
import ScrollToTop from './components/ScrollToTop'; // Import ScrollToTop component
import './index.css';

const App = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('fullname')); // Check if the user is authenticated
    const [query, setQuery] = useState(''); // State for search query

    useEffect(() => {
        const handleStorageChange = () => {
            setIsAuthenticated(!!localStorage.getItem('fullname'));
        };

        window.addEventListener('storage', handleStorageChange);
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const searchMovie = () => {
        console.log('Searching for:', query);
    };

    const styles = {
        section: { padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' },
        searchBar: { display: 'flex', gap: '10px', marginBottom: '20px' },
        input: { flex: 1, padding: '10px', fontSize: '16px', borderRadius: '4px' },
        button: { padding: '10px 20px', backgroundColor: '#007bff', color: '#fff', borderRadius: '4px' },
        tip: { fontSize: '14px', color: '#555' },
    };

    return (
        <Router>
            <ScrollToTop /> {/* Ensures the page scrolls to the top on route change */}
            <Routes>
                {/* Protected Routes */}
                <Route
                    path="/"
                    element={isAuthenticated ? <Home setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/signin" />}
                />
                <Route
                    path="/profile"
                    element={isAuthenticated ? <Profile /> : <Navigate to="/signin" />}
                />
                <Route
                    path="/history"
                    element={isAuthenticated ? <History /> : <Navigate to="/signin" />} // History Page Route
                />

                {/* Public Routes */}
                <Route
                    path="/signin"
                    element={!isAuthenticated ? <SignIn setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/" />}
                />
                <Route
                    path="/signup"
                    element={!isAuthenticated ? <SignUp setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/" />}
                />

                {/* Search and Recommendations Routes */}
                <Route
                    path="/search"
                    element={<SearchSection query={query} setQuery={setQuery} searchMovie={searchMovie} styles={styles} />}
                />
                <Route path="/recommendations" element={<RecommendationsPage />} />

                {/* Fallback Route */}
                <Route path="*" element={<Navigate to="/signin" />} />
            </Routes>
        </Router>
    );
};

export default App;
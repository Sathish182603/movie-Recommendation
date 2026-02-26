import React, { useState, useEffect } from 'react';
import '../styles/History.css'; // Import the CSS file

const History = () => {
    const [searchHistory, setSearchHistory] = useState([]);
    const [userActivity, setUserActivity] = useState([]);

    useEffect(() => {
        // Retrieve search history from localStorage
        const storedSearchHistory = JSON.parse(localStorage.getItem('searchHistory')) || [];
        setSearchHistory(storedSearchHistory);

        // Retrieve user activity history from localStorage
        const storedUserActivity = JSON.parse(localStorage.getItem('userActivity')) || [];
        setUserActivity(storedUserActivity);
    }, []);

    const handleClearHistory = () => {
        // Clear history from localStorage
        localStorage.removeItem('searchHistory');
        localStorage.removeItem('userActivity');

        // Clear history from state
        setSearchHistory([]);
        setUserActivity([]);

        alert('History has been cleared.');
    };

    return (
        <div className="history-container">
            <h1>Your History</h1>

            <h2>Search History</h2>
            {searchHistory.length > 0 ? (
                <ul>
                    {searchHistory.map((item, index) => (
                        <li key={index}>
                            <p>
                                <strong>Search:</strong> "{item.query}" <br />
                                <span><strong>Date:</strong> {item.date}</span>
                            </p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="no-history">No search history available.</p>
            )}

            <h2>User Activity</h2>
            {userActivity.length > 0 ? (
                <ul>
                    {userActivity.map((item, index) => (
                        <li key={index}>
                            <p>
                                <strong>Action:</strong> {item.action} <br />
                                <span><strong>Details:</strong> {item.details}</span> <br />
                                <span><strong>Date:</strong> {item.date}</span>
                            </p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="no-history">No user activity available.</p>
            )}

            {/* Clear History Button */}
            <button className="clear-history-button" onClick={handleClearHistory}>
                Clear History
            </button>
        </div>
    );
};

export default History;
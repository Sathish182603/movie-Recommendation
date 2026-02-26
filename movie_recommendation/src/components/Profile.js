import React from 'react';
import '../styles/Profile.css';

const Profile = () => {
    const fullname = localStorage.getItem('fullname');
    const email = localStorage.getItem('email');

    // Redirect to login if the user is not authenticated
    if (!fullname || !email) {
        window.location.href = '/signin';
    }

    const handleLogout = () => {
        localStorage.removeItem('fullname');
        localStorage.removeItem('email');
        alert('You have been logged out.');
        window.location.href = '/signin';
    };

    const handleHome = () => {
        window.location.href = '/';
    };

    const handleHistory = () => {
        window.location.href = '/history'; // Navigate to the history page
    };

    return (
        <div className="profile-container">
            <h1>Welcome, {fullname}!</h1>
            <p>Email: {email}</p>
            <div className="button-group">
                <button onClick={handleLogout}>Logout</button>
                <button onClick={handleHome}>Home</button>
                <button onClick={handleHistory}>History</button>
            </div>
        </div>
    );
};

export default Profile;
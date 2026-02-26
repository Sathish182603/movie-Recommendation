import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/SignIn.css';

const SignIn = ({ setIsAuthenticated }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate(); // Hook for navigation

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission
        setLoading(true);

        try {
            console.log('Submitting sign-in form...');
            const response = await fetch('http://localhost:5000/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const result = await response.json();
            console.log('Response received:', result);

            if (response.ok) {
                console.log('Sign-in successful. Redirecting to home page...');
                localStorage.setItem('fullname', result.fullname);
                localStorage.setItem('email', result.email);
                setIsAuthenticated(true); // Update authentication state
                navigate('/'); // Redirect to the home page
            } else {
                console.log('Sign-in failed:', result.message);
                alert(result.message || 'Invalid email or password. Please try again.');
            }
        } catch (error) {
            console.error('Error during sign-in:', error);
            alert('Error: Unable to connect to the server');
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="signin-container">
            <h1>Sign In</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? 'Signing In...' : 'Sign In'}
                </button>
            </form>
            <div className="signup-link">
                Don't have an account? <Link to="/signup">Sign Up</Link>
            </div>
        </div>
    );
};
export default SignIn;
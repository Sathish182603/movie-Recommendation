import React, { useState } from 'react';
import '../styles/SignUp.css';

const SignUp = () => {
    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check if passwords match
        if (password !== confirmPassword) {
            alert('Passwords do not match. Please try again.');
            return;
        }

        try {
            // Send signup data to the backend
            const response = await fetch('http://localhost:5000/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullname, email, password }),
            });

            const result = await response.json();

            if (response.ok) {
                alert('Your account has been created successfully! Redirecting to the Sign In page...');
                setTimeout(() => {
                    window.location.href = '/signin';
                }, 1000);
            } else {
                alert(result.message || 'Error: Unable to register');
            }
        } catch (error) {
            alert('Error: Unable to connect to the server');
        }
    };

    return (
        <div className="signup-container">
            <h1>Create an Account</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Full Name"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    required
                />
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
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
                <button type="submit">Sign Up</button>
            </form>
            <div className="info-text">
                Already have an account? <a href="/signin">Sign In</a>
            </div>
        </div>
    );
};

export default SignUp;
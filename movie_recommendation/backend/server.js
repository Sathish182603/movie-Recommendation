const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt'); // For password hashing

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/wt_project', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB:', err));

// Define User Schema and Model
const userSchema = new mongoose.Schema({
    fullname: String,
    email: { type: String, unique: true },
    password: String, // Hashed password
});

const User = mongoose.model('User', userSchema);

const app = express();

// Middleware
app.use(bodyParser.json()); // Parse JSON request bodies
app.use(cors()); // Enable CORS for cross-origin requests

// Sign Up endpoint
app.post('/signup', async (req, res) => {
    const { fullname, email, password } = req.body;

    try {
        // Check if the user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'User already exists' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user
        const newUser = new User({ fullname, email, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Error during sign up:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Sign In endpoint
app.post('/signin', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if the user exists in the database
        const user = await User.findOne({ email });

        if (!user) {
            // If the email is not found
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Validate the password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            // If the password is incorrect
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // If credentials are valid, return the user's full name and email
        res.status(200).json({ message: 'Sign In successful', fullname: user.fullname, email: user.email });
    } catch (error) {
        console.error('Error during sign in:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
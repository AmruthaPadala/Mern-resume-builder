import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Helper to create JWT
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
        expiresIn: '1d'
    });
};

export const signup = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create user
        const user = await User.create({ email, password });

        res.status(201).json({
            message: 'User created successfully',
            user: { id: user._id, email: user.email }
        });
    } catch (err) {
        res.status(500).json({ message: 'Error creating user', error: err.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Create token
        const token = createToken(user._id);

        res.json({
            message: 'Login successful',
            token,
            user: { id: user._id, email: user.email }
        });
    } catch (err) {
        res.status(500).json({ message: 'Error during login', error: err.message });
    }
};

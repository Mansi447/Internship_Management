const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


const createToken = (user, jwtSecret, expiresIn) => {
return jwt.sign({ id: user._id, email: user.email }, jwtSecret, { expiresIn });
};


exports.register = async (req, res) => {
const errors = validationResult(req);
if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });


const { name, email, course, year, password } = req.body;
try {
let existing = await User.findOne({ email });
if (existing) return res.status(409).json({ message: 'User already exists with this email' });


const user = new User({ name, email, course, year, password });
await user.save();


const token = createToken(user, process.env.JWT_SECRET, process.env.JWT_EXPIRES_IN || '7d');


res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, course: user.course, year: user.year } });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.login = async (req, res) => {
const errors = validationResult(req);
if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });


const { email, password } = req.body;
try {
const user = await User.findOne({ email });
if (!user) return res.status(401).json({ message: 'Invalid credentials' });


const isMatch = await user.comparePassword(password);
if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });


const token = createToken(user, process.env.JWT_SECRET, process.env.JWT_EXPIRES_IN || '7d');


res.json({ token, user: { id: user._id, name: user.name, email: user.email, course: user.course, year: user.year } });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


exports.getProfile = async (req, res) => {
try {
const user = await User.findById(req.user.id).select('-password');
if (!user) return res.status(404).json({ message: 'User not found' });
res.json(user);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};
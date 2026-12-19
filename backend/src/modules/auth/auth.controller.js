import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';
import User from './user.model.js';

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email };
}

function createToken(user) {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured.');
  }
  return jwt.sign({ sub: user._id.toString(), email: user.email }, process.env.JWT_SECRET, {
    expiresIn: '7d',
    jwtid: randomUUID(),
  });
}

export async function register(request, response) {
  try {
    const { name, email, password } = request.body;
    if (!name || !email || !password) {
      return response.status(400).json({ message: 'Name, email and password are required.' });
    }
    if (password.length < 8) {
      return response.status(400).json({ message: 'Password must be at least 8 characters.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return response.status(409).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: passwordHash });
    const token = createToken(user);
    return response.status(201).json({ message: 'Registration successful.', token, user: publicUser(user) });
  } catch (error) {
    if (error?.code === 11000) {
      return response.status(409).json({ message: 'An account with this email already exists.' });
    }
    if (error?.name === 'ValidationError') {
      return response.status(400).json({ message: Object.values(error.errors)[0]?.message || 'Invalid registration details.' });
    }
    console.error('Registration failed:', error);
    return response.status(500).json({ message: 'Unable to register. Please try again.' });
  }
}

export async function login(request, response) {
  try {
    const { email, password } = request.body;
    if (!email || !password) {
      return response.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return response.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = createToken(user);
    return response.json({ message: 'Login successful.', token, user: publicUser(user) });
  } catch (error) {
    console.error('Login failed:', error);
    return response.status(500).json({ message: 'Unable to login. Please try again.' });
  }
}

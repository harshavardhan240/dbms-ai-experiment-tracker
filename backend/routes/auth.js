import { Router } from 'express';
import bcrypt      from 'bcrypt';
import pool        from '../config/db.js';

const router = Router();

// ── POST /auth/signup ─────────────────────────────────────
router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;

  // 1. Basic validation
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    // 2. Check if email already exists
    const [existing] = await pool.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already registered.' });
    }

    // 3. Hash the password (10 = salt rounds, higher = slower but safer)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Insert new user into DB
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );

    // 5. Respond with the new user's ID
    res.status(201).json({
      message: 'Account created successfully.',
      user_id: result.insertId,
      name
    });

  } catch (err) {
    console.error('Signup error:', err.message);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});


// ── POST /auth/login ──────────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // 1. Basic validation
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    // 2. Find user by email
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const user = rows[0];

    // 3. Compare submitted password against stored hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    // 4. Return user info (never return the password!)
    res.json({
      message: 'Login successful.',
      user_id: user.id,
      name:    user.name,
      email:   user.email
    });

  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

export default router;
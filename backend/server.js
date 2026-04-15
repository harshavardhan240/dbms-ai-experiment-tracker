import express    from 'express';
import cors       from 'cors';
import dotenv     from 'dotenv';
import './config/db.js'; 
import authRoutes from './routes/auth.js';
import expRoutes  from './routes/experiments.js';

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────
app.use(cors());           // allow requests from React frontend
app.use(express.json());   // parse incoming JSON request bodies

// ── Routes ───────────────────────────────────────────────
app.use('/auth',         authRoutes);
app.use('/experiments',  expRoutes);
// Backwards-compatible /api prefix (optional for frontend)
app.use('/api/auth',         authRoutes);
app.use('/api/experiments',  expRoutes);

// ── Health check ─────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'Experiment Tracker API is running ✓' });
});

// ── Start server ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
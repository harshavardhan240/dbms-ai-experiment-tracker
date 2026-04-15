import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

const EXPERIMENT_QUERY = `
  SELECT
    e.id              AS experiment_id,
    e.accuracy,
    e.loss,
    e.created_at,
    u.name            AS user_name,
    m.name            AS model_name,
    m.algorithm,
    m.framework,
    d.name            AS dataset_name,
    d.source          AS dataset_source,
    d.size            AS dataset_size,
    h.learning_rate,
    h.batch_size,
    h.epochs
  FROM experiments e
  JOIN users          u ON e.user_id    = u.id
  JOIN models         m ON e.model_id   = m.id
  JOIN datasets       d ON e.dataset_id = d.id
  LEFT JOIN hyperparameters h ON h.experiment_id = e.id
`;

function getRequesterUserId(req) {
  const raw = req.header('x-user-id') ?? req.query.user_id ?? req.body?.user_id;
  if (raw === undefined || raw === null || raw === '') return null;
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
}

// ── 1. POST /experiments/add  (MUST be before /:user_id) ──
router.post('/add', async (req, res) => {
  const {
    user_id, model_id, dataset_id,
    accuracy, loss,
    learning_rate, batch_size, epochs
  } = req.body;

  if (!user_id || !model_id || !dataset_id ||
    accuracy === undefined || loss === undefined ||
    !learning_rate || !batch_size || !epochs) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [expResult] = await connection.query(
      `INSERT INTO experiments (user_id, model_id, dataset_id, accuracy, loss)
       VALUES (?, ?, ?, ?, ?)`,
      [user_id, model_id, dataset_id, accuracy, loss]
    );

    const experiment_id = expResult.insertId;

    await connection.query(
      `INSERT INTO hyperparameters (experiment_id, learning_rate, batch_size, epochs)
       VALUES (?, ?, ?, ?)`,
      [experiment_id, learning_rate, batch_size, epochs]
    );

    await connection.commit();

    res.status(201).json({
      message: 'Experiment added successfully.',
      experiment_id
    });

  } catch (err) {
    await connection.rollback();
    console.error('Add experiment error:', err.message);
    res.status(500).json({ error: 'Failed to add experiment.' });

  } finally {
    connection.release();
  }
});

// ── DELETE /experiments/:id ───────────────────────────────
// Only the owner (user_id) can delete their experiment.
router.delete('/:id', async (req, res) => {
  const experimentId = Number(req.params.id);
  const requesterUserId = getRequesterUserId(req);

  if (!Number.isInteger(experimentId) || experimentId <= 0) {
    return res.status(400).json({ error: 'Invalid experiment id.' });
  }
  if (!requesterUserId) {
    return res.status(401).json({ error: 'Unauthorized: missing user context.' });
  }

  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT user_id FROM experiments WHERE id = ?',
      [experimentId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Experiment not found.' });
    }

    const ownerUserId = rows[0].user_id;
    if (Number(ownerUserId) !== requesterUserId) {
      return res.status(403).json({ error: 'Forbidden: you do not own this experiment.' });
    }

    await connection.beginTransaction();
    await connection.query('DELETE FROM hyperparameters WHERE experiment_id = ?', [experimentId]);
    await connection.query('DELETE FROM experiments WHERE id = ?', [experimentId]);
    await connection.commit();

    return res.json({ message: 'Experiment deleted successfully.' });
  } catch (err) {
    try { await connection.rollback(); } catch {}
    console.error('Delete experiment error:', err.message);
    return res.status(500).json({ error: 'Failed to delete experiment.' });
  } finally {
    connection.release();
  }
});


// ── 2. GET /experiments/best/:user_id ─────────────────────
router.get('/best/:user_id', async (req, res) => {
  const { user_id } = req.params;

  try {
    const [rows] = await pool.query(
      EXPERIMENT_QUERY +
      ' WHERE e.user_id = ? ORDER BY e.accuracy DESC LIMIT 1',
      [user_id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'No experiments found.' });
    }

    res.json({ best_experiment: rows[0] });

  } catch (err) {
    console.error('Best experiment error:', err.message);
    res.status(500).json({ error: 'Failed to fetch best experiment.' });
  }
});


// ── 3. GET /experiments/worst/:user_id ────────────────────
router.get('/worst/:user_id', async (req, res) => {
  const { user_id } = req.params;

  try {
    const [rows] = await pool.query(
      EXPERIMENT_QUERY +
      ' WHERE e.user_id = ? ORDER BY e.accuracy ASC LIMIT 1',
      [user_id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'No experiments found.' });
    }

    res.json({ worst_experiment: rows[0] });

  } catch (err) {
    console.error('Worst experiment error:', err.message);
    res.status(500).json({ error: 'Failed to fetch worst experiment.' });
  }
});


// ── 4. GET /experiments/:user_id  (MUST be last) ──────────
router.get('/:user_id', async (req, res) => {
  const { user_id } = req.params;

  try {
    const [rows] = await pool.query(
      EXPERIMENT_QUERY + ' WHERE e.user_id = ? ORDER BY e.created_at DESC',
      [user_id]
    );

    res.json({ experiments: rows });

  } catch (err) {
    console.error('Get experiments error:', err.message);
    res.status(500).json({ error: 'Failed to fetch experiments.' });
  }
});

export default router;
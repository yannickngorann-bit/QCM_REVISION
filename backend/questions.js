const express = require('express');
const router = express.Router();
const db = require('./db');
const authMiddleware = require('./authMiddleware');

// GET - Liste toutes les questions (avec filtre optionnel par catégorie)
router.get('/', (req, res) => {
  const { categorie_id, active } = req.query;
  
  let query = `
    SELECT q.*, c.nom as categorie_nom 
    FROM questions q 
    LEFT JOIN categories c ON q.categorie_id = c.id 
    WHERE 1=1
  `;
  const params = [];

  if (categorie_id) {
    query += ' AND q.categorie_id = ?';
    params.push(categorie_id);
  }

  if (active !== undefined) {
    query += ' AND q.active = ?';
    params.push(active === 'true' ? 1 : 0);
  }

  query += ' ORDER BY q.id DESC';

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    res.json(results);
  });
});

// GET - Une question par ID
router.get('/:id', (req, res) => {
  const { id } = req.params;

  db.query(
    'SELECT q.*, c.nom as categorie_nom FROM questions q LEFT JOIN categories c ON q.categorie_id = c.id WHERE q.id = ?',
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      if (results.length === 0) {
        return res.status(404).json({ message: 'Question non trouvée' });
      }
      res.json(results[0]);
    }
  );
});

// POST - Créer une question (admin)
router.post('/', authMiddleware(), (req, res) => {
  const { categorie_id, question, reponse_correcte, explication, active } = req.body;

  if (!question || !reponse_correcte) {
    return res.status(400).json({ message: 'Question et réponse sont requises' });
  }

  if (!['VRAI', 'FAUX'].includes(reponse_correcte)) {
    return res.status(400).json({ message: 'La réponse doit être VRAI ou FAUX' });
  }

  db.query(
    'INSERT INTO questions (categorie_id, question, reponse_correcte, explication, active) VALUES (?, ?, ?, ?, ?)',
    [categorie_id || null, question, reponse_correcte, explication || null, active !== false],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      res.status(201).json({ 
        id: result.insertId, 
        categorie_id, 
        question, 
        reponse_correcte, 
        explication,
        active: active !== false
      });
    }
  );
});

// PUT - Modifier une question (admin)
router.put('/:id', authMiddleware(), (req, res) => {
  const { id } = req.params;
  const { categorie_id, question, reponse_correcte, explication, active } = req.body;

  if (reponse_correcte && !['VRAI', 'FAUX'].includes(reponse_correcte)) {
    return res.status(400).json({ message: 'La réponse doit être VRAI ou FAUX' });
  }

  db.query(
    'UPDATE questions SET categorie_id = ?, question = ?, reponse_correcte = ?, explication = ?, active = ? WHERE id = ?',
    [categorie_id, question, reponse_correcte, explication, active, id],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Question non trouvée' });
      }
      res.json({ message: 'Question mise à jour' });
    }
  );
});

// DELETE - Supprimer une question (admin)
router.delete('/:id', authMiddleware(), (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM questions WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Question non trouvée' });
    }
    res.json({ message: 'Question supprimée' });
  });
});

// POST - Import en masse de questions (admin)
router.post('/import', authMiddleware(), (req, res) => {
  const { questions } = req.body; // Array de { question, reponse_correcte, categorie_id, explication }

  if (!Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ message: 'Format invalide' });
  }

  const values = questions.map(q => [
    q.categorie_id || null,
    q.question,
    q.reponse_correcte,
    q.explication || null,
    q.active !== false
  ]);

  db.query(
    'INSERT INTO questions (categorie_id, question, reponse_correcte, explication, active) VALUES ?',
    [values],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      res.status(201).json({ message: `${result.affectedRows} questions importées` });
    }
  );
});

module.exports = router;

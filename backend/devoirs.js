const express = require('express');
const router = express.Router();
const db = require('./db');

// GET - Liste des devoirs
router.get('/', (req, res) => {
  const { categorie_id, active } = req.query;
  
  let query = `
    SELECT d.*, c.nom as categorie_nom 
    FROM devoirs d 
    LEFT JOIN categories c ON d.categorie_id = c.id 
    WHERE 1=1
  `;
  const params = [];

  if (categorie_id) {
    query += ' AND d.categorie_id = ?';
    params.push(categorie_id);
  }

  if (active !== undefined) {
    query += ' AND d.active = ?';
    params.push(active === 'true' ? 1 : 0);
  }

  query += ' ORDER BY d.created_at DESC';

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    res.json(results);
  });
});

// GET - Un devoir spécifique
router.get('/:id', (req, res) => {
  db.query(
    `SELECT d.*, c.nom as categorie_nom 
     FROM devoirs d 
     LEFT JOIN categories c ON d.categorie_id = c.id 
     WHERE d.id = ?`,
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      if (results.length === 0) return res.status(404).json({ message: 'Devoir non trouvé' });
      res.json(results[0]);
    }
  );
});

// POST - Créer un devoir
router.post('/', (req, res) => {
  const { categorie_id, titre, description, duree_minutes, nombre_questions } = req.body;

  if (!categorie_id || !titre) {
    return res.status(400).json({ message: 'Catégorie et titre requis' });
  }

  db.query(
    'INSERT INTO devoirs (categorie_id, titre, description, duree_minutes, nombre_questions) VALUES (?, ?, ?, ?, ?)',
    [categorie_id, titre, description || null, duree_minutes || null, nombre_questions || null],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      res.status(201).json({ message: 'Devoir créé', id: result.insertId });
    }
  );
});

// PUT - Modifier un devoir
router.put('/:id', (req, res) => {
  const { titre, description, duree_minutes, nombre_questions, active } = req.body;
  
  const updates = [];
  const params = [];

  if (titre !== undefined) {
    updates.push('titre = ?');
    params.push(titre);
  }
  if (description !== undefined) {
    updates.push('description = ?');
    params.push(description);
  }
  if (duree_minutes !== undefined) {
    updates.push('duree_minutes = ?');
    params.push(duree_minutes);
  }
  if (nombre_questions !== undefined) {
    updates.push('nombre_questions = ?');
    params.push(nombre_questions);
  }
  if (active !== undefined) {
    updates.push('active = ?');
    params.push(active);
  }

  if (updates.length === 0) {
    return res.status(400).json({ message: 'Aucune modification fournie' });
  }

  params.push(req.params.id);

  db.query(
    `UPDATE devoirs SET ${updates.join(', ')} WHERE id = ?`,
    params,
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Devoir non trouvé' });
      res.json({ message: 'Devoir modifié' });
    }
  );
});

// DELETE - Supprimer un devoir
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM devoirs WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Devoir non trouvé' });
    res.json({ message: 'Devoir supprimé' });
  });
});

// GET - Questions d'un devoir spécifique
router.get('/:id/questions', (req, res) => {
  db.query(
    'SELECT * FROM questions WHERE devoir_id = ? AND active = 1 ORDER BY created_at',
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      res.json(results);
    }
  );
});

module.exports = router;

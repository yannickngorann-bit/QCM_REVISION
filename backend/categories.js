const express = require('express');
const router = express.Router();
const db = require('./db');
const authMiddleware = require('./authMiddleware');

// GET - Liste toutes les catégories
router.get('/', (req, res) => {
  db.query('SELECT * FROM categories ORDER BY nom', (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    res.json(results);
  });
});

// POST - Créer une catégorie (admin)
router.post('/', authMiddleware(), (req, res) => {
  const { nom, description } = req.body;
  
  if (!nom) {
    return res.status(400).json({ message: 'Le nom est requis' });
  }

  db.query(
    'INSERT INTO categories (nom, description) VALUES (?, ?)',
    [nom, description || null],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      res.status(201).json({ id: result.insertId, nom, description });
    }
  );
});

// PUT - Modifier une catégorie (admin)
router.put('/:id', authMiddleware(), (req, res) => {
  const { id } = req.params;
  const { nom, description } = req.body;

  db.query(
    'UPDATE categories SET nom = ?, description = ? WHERE id = ?',
    [nom, description, id],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Catégorie non trouvée' });
      }
      res.json({ message: 'Catégorie mise à jour' });
    }
  );
});

// DELETE - Supprimer une catégorie (admin)
router.delete('/:id', authMiddleware(), (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM categories WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Catégorie non trouvée' });
    }
    res.json({ message: 'Catégorie supprimée' });
  });
});

module.exports = router;

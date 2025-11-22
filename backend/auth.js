const express = require('express');
const router = express.Router();
const db = require('./db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// POST - Login admin
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username et password requis' });
  }

  db.query(
    'SELECT * FROM admins WHERE username = ?',
    [username],
    async (err, results) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });

      if (results.length === 0) {
        return res.status(401).json({ message: 'Identifiants invalides' });
      }

      const admin = results[0];

      // Vérifier le mot de passe
      const match = await bcrypt.compare(password, admin.password_hash);

      if (!match) {
        return res.status(401).json({ message: 'Identifiants invalides' });
      }

      // Générer le token JWT
      const token = jwt.sign(
        { id: admin.id, username: admin.username },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        token,
        user: {
          id: admin.id,
          username: admin.username
        }
      });
    }
  );
});

// POST - Créer un nouvel admin (protégé - nécessite déjà un token admin)
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username et password requis' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    db.query(
      'INSERT INTO admins (username, password_hash) VALUES (?, ?)',
      [username, hash],
      (err, result) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'Ce username existe déjà' });
          }
          return res.status(500).json({ message: 'Erreur serveur', error: err.message });
        }
        res.status(201).json({ message: 'Admin créé avec succès', id: result.insertId });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;

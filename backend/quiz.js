const express = require('express');
const router = express.Router();
const db = require('./db');

// POST - Soumettre un quiz et calculer le score
router.post('/submit', (req, res) => {
  const { nom_etudiant, categorie_id, reponses } = req.body;
  // reponses = [{ question_id, reponse_donnee }, ...]

  if (!reponses || !Array.isArray(reponses) || reponses.length === 0) {
    return res.status(400).json({ message: 'Aucune réponse fournie' });
  }

  const questionIds = reponses.map(r => r.question_id);

  // Récupérer les bonnes réponses
  db.query(
    'SELECT id, reponse_correcte, question, explication FROM questions WHERE id IN (?)',
    [questionIds],
    (err, questions) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });

      const questionsMap = new Map(questions.map(q => [q.id, q]));
      let score = 0;
      const resultats = [];

      reponses.forEach(r => {
        const question = questionsMap.get(r.question_id);
        if (question) {
          const est_correcte = question.reponse_correcte === r.reponse_donnee;
          if (est_correcte) score++;
          
          resultats.push({
            question_id: r.question_id,
            question_texte: question.question,
            reponse_donnee: r.reponse_donnee,
            reponse_correcte: question.reponse_correcte,
            est_correcte,
            explication: question.explication
          });
        }
      });

      const total = reponses.length;
      const pourcentage = ((score / total) * 100).toFixed(2);

      // Enregistrer la session dans la DB
      db.query(
        'INSERT INTO sessions_quiz (nom_etudiant, categorie_id, score, total_questions, pourcentage) VALUES (?, ?, ?, ?, ?)',
        [nom_etudiant || 'Anonyme', categorie_id || null, score, total, pourcentage],
        (err, result) => {
          if (err) {
            console.error('Erreur enregistrement session:', err);
          } else {
            const sessionId = result.insertId;

            // Enregistrer les réponses détaillées
            const reponsesDetails = reponses.map(r => {
              const question = questionsMap.get(r.question_id);
              return [
                sessionId,
                r.question_id,
                r.reponse_donnee,
                question ? (question.reponse_correcte === r.reponse_donnee ? 1 : 0) : 0
              ];
            });

            db.query(
              'INSERT INTO reponses_detaillees (session_id, question_id, reponse_donnee, est_correcte) VALUES ?',
              [reponsesDetails],
              (err2) => {
                if (err2) console.error('Erreur enregistrement détails:', err2);
              }
            );
          }
        }
      );

      res.json({
        score,
        total,
        pourcentage: parseFloat(pourcentage),
        resultats
      });
    }
  );
});

// GET - Historique des sessions (optionnel)
router.get('/history', (req, res) => {
  const { limit } = req.query;

  const query = `
    SELECT s.*, c.nom as categorie_nom 
    FROM sessions_quiz s 
    LEFT JOIN categories c ON s.categorie_id = c.id 
    ORDER BY s.date_quiz DESC 
    ${limit ? 'LIMIT ?' : ''}
  `;

  const params = limit ? [parseInt(limit)] : [];

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    res.json(results);
  });
});

// GET - Statistiques globales
router.get('/stats', (req, res) => {
  db.query(
    `SELECT 
      COUNT(*) as total_sessions,
      AVG(pourcentage) as moyenne_pourcentage,
      MAX(pourcentage) as meilleur_score,
      MIN(pourcentage) as pire_score
    FROM sessions_quiz`,
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err.message });
      res.json(results[0]);
    }
  );
});

module.exports = router;

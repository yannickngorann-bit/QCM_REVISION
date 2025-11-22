const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Routes
const authRoutes = require('./auth');
const categoriesRoutes = require('./categories');
const questionsRoutes = require('./questions');
const quizRoutes = require('./quiz');

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/questions', questionsRoutes);
app.use('/api/quiz', quizRoutes);

// Route test
app.get('/', (req, res) => {
  res.json({ message: 'API QCM Révision 🎓', version: '1.0.0' });
});

// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📚 API accessible sur http://localhost:${PORT}`);
});

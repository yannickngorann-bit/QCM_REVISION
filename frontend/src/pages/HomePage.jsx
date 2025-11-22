import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [catRes, statsRes] = await Promise.all([
        api.get('/categories'),
        api.get('/quiz/stats')
      ]);
      setCategories(catRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Erreur chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          🎓 QCM Révision
        </h1>
        <p className="text-xl text-gray-600">
          Révisez efficacement avec des QCM interactifs
        </p>
      </div>

      {/* Statistiques */}
      {stats && stats.total_sessions > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">📊 Statistiques</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded">
              <p className="text-sm text-gray-600">Sessions</p>
              <p className="text-2xl font-bold text-blue-600">{stats.total_sessions}</p>
            </div>
            <div className="bg-green-50 p-4 rounded">
              <p className="text-sm text-gray-600">Moyenne</p>
              <p className="text-2xl font-bold text-green-600">
                {(parseFloat(stats.moyenne_pourcentage) || 0).toFixed(1)}%
              </p>
            </div>
            <div className="bg-purple-50 p-4 rounded">
              <p className="text-sm text-gray-600">Meilleur score</p>
              <p className="text-2xl font-bold text-purple-600">
                {(parseFloat(stats.meilleur_score) || 0).toFixed(1)}%
              </p>
            </div>
            <div className="bg-orange-50 p-4 rounded">
              <p className="text-sm text-gray-600">Score le plus bas</p>
              <p className="text-2xl font-bold text-orange-600">
                {(parseFloat(stats.pire_score) || 0).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Catégories */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-semibold mb-6">📚 Choisissez une catégorie</h2>
        
        {categories.length === 0 ? (
          <p className="text-gray-500">Aucune catégorie disponible pour le moment.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all p-6"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {cat.nom}
                </h3>
                {cat.description && (
                  <p className="text-sm text-gray-600 mb-4">{cat.description}</p>
                )}
                <div className="flex gap-2 mt-4">
                  <Link
                    to={`/study/${cat.id}`}
                    className="flex-1 bg-purple-600 text-white text-center py-2 px-4 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors"
                  >
                    📖 Réviser
                  </Link>
                  <Link
                    to={`/quiz/${cat.id}`}
                    className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    🎯 Tester
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Boutons globaux */}
        <div className="mt-6 flex gap-4 justify-center">
          <Link
            to="/study"
            className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            📖 Mode Révision (Toutes catégories)
          </Link>
          <Link
            to="/quiz"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            🎲 Quiz Aléatoire (Toutes catégories)
          </Link>
        </div>
      </div>

      {/* Lien admin */}
      <div className="text-center">
        <Link
          to="/admin/login"
          className="text-gray-500 hover:text-gray-700 underline text-sm"
        >
          🔐 Accès administrateur
        </Link>
      </div>
    </div>
  );
}

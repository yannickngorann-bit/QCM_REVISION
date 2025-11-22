import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ questions: 0, categories: 0 });
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/admin/login');
      return;
    }
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [questionsRes, categoriesRes, historyRes] = await Promise.all([
        api.get('/questions'),
        api.get('/categories'),
        api.get('/quiz/history?limit=10')
      ]);

      setStats({
        questions: questionsRes.data.length,
        categories: categoriesRes.data.length
      });
      setHistory(historyRes.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              🎓 Admin QCM
            </h1>
            <div className="flex gap-4">
              <Link
                to="/"
                className="text-gray-600 hover:text-gray-800"
              >
                Accueil
              </Link>
              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-800"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              📝 Questions
            </h3>
            <p className="text-4xl font-bold text-blue-600">
              {stats.questions}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              📚 Catégories
            </h3>
            <p className="text-4xl font-bold text-green-600">
              {stats.categories}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Actions rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to="/admin/questions"
              className="block bg-blue-600 text-white text-center py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              📝 Gérer les Questions
            </Link>
            <button
              onClick={() => alert('Fonctionnalité à venir')}
              className="bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              📚 Gérer les Catégories
            </button>
          </div>
        </div>

        {/* Historique */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">📊 Dernières sessions</h2>
          {history.length === 0 ? (
            <p className="text-gray-500">Aucune session enregistrée</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                      Date
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                      Étudiant
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                      Catégorie
                    </th>
                    <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">
                      Score
                    </th>
                    <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">
                      %
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {history.map((session) => (
                    <tr key={session.id}>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {new Date(session.date_quiz).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {session.nom_etudiant || 'Anonyme'}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {session.categorie_nom || 'Toutes'}
                      </td>
                      <td className="px-4 py-2 text-sm text-center">
                        {session.score}/{session.total_questions}
                      </td>
                      <td className="px-4 py-2 text-sm text-center">
                        <span
                          className={`font-semibold ${
                            session.pourcentage >= 80
                              ? 'text-green-600'
                              : session.pourcentage >= 60
                              ? 'text-orange-600'
                              : 'text-red-600'
                          }`}
                        >
                          {session.pourcentage}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

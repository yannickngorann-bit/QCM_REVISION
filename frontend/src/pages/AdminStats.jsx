import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function AdminStats() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [limit, setLimit] = useState(50);

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/admin/login');
      return;
    }
    loadData();
  }, [limit]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, historyRes] = await Promise.all([
        api.get('/quiz/stats'),
        api.get(`/quiz/history?limit=${limit}`)
      ]);
      setStats(statsRes.data);
      setHistory(historyRes.data);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const handleResetStats = async () => {
    if (!confirm('⚠️ ATTENTION : Cette action est irréversible !\n\nVoulez-vous vraiment supprimer TOUTES les statistiques et l\'historique des quiz ?\n\nToutes les sessions et réponses seront définitivement effacées.')) {
      return;
    }

    if (!confirm('Êtes-vous ABSOLUMENT sûr ? Cette action ne peut pas être annulée.')) {
      return;
    }

    try {
      await api.delete('/quiz/reset-stats');
      alert('✅ Statistiques réinitialisées avec succès');
      loadData();
    } catch (error) {
      console.error('Erreur:', error);
      alert(error.response?.data?.message || 'Erreur lors de la réinitialisation');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  const filteredHistory = filter === 'all' 
    ? history 
    : history.filter(s => {
        if (filter === 'success') return s.pourcentage >= 80;
        if (filter === 'medium') return s.pourcentage >= 60 && s.pourcentage < 80;
        if (filter === 'fail') return s.pourcentage < 60;
        return true;
      });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              📊 Statistiques & Historique
            </h1>
            <div className="flex gap-4">
              <Link to="/admin" className="text-gray-600 hover:text-gray-800">
                Dashboard
              </Link>
              <Link to="/" className="text-gray-600 hover:text-gray-800">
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
        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl text-gray-600">Chargement...</div>
          </div>
        ) : (
          <>
            {/* Statistiques globales */}
            {stats && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold">📈 Statistiques globales</h2>
                  <button
                    onClick={handleResetStats}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors text-sm"
                  >
                    🗑️ Réinitialiser les statistiques
                  </button>
                </div>

                {stats.total_sessions > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Total Sessions</p>
                      <p className="text-3xl font-bold text-blue-600">{stats.total_sessions}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Moyenne</p>
                      <p className="text-3xl font-bold text-green-600">
                        {Number(stats.moyenne_pourcentage)?.toFixed(1) || '0.0'}%
                      </p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Meilleur score</p>
                      <p className="text-3xl font-bold text-purple-600">
                        {Number(stats.meilleur_score)?.toFixed(1) || '0.0'}%
                      </p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Score le plus bas</p>
                      <p className="text-3xl font-bold text-orange-600">
                        {Number(stats.pire_score)?.toFixed(1) || '0.0'}%
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">Aucune statistique disponible</p>
                )}
              </div>
            )}

            {/* Filtres et historique */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">📋 Historique des sessions</h2>
                
                <div className="flex gap-3 items-center">
                  <select
                    value={limit}
                    onChange={(e) => setLimit(parseInt(e.target.value))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="20">20 dernières</option>
                    <option value="50">50 dernières</option>
                    <option value="100">100 dernières</option>
                    <option value="500">500 dernières</option>
                  </select>

                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">Tous les scores</option>
                    <option value="success">≥ 80% (Réussite)</option>
                    <option value="medium">60-79% (Moyen)</option>
                    <option value="fail">&lt; 60% (Échec)</option>
                  </select>
                </div>
              </div>

              {filteredHistory.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Aucune session trouvée</p>
              ) : (
                <>
                  <div className="mb-4 text-sm text-gray-600">
                    Affichage de {filteredHistory.length} session(s) sur {history.length}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            Date & Heure
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            Étudiant
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            Catégorie
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                            Score
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                            Pourcentage
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredHistory.map((session) => (
                          <tr key={session.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-sm text-gray-700">
                              {new Date(session.date_quiz).toLocaleDateString('fr-FR', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700">
                              {session.nom_etudiant || 'Anonyme'}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700">
                              {session.categorie_nom || 'Toutes catégories'}
                            </td>
                            <td className="px-4 py-3 text-sm text-center font-medium">
                              {session.score}/{session.total_questions}
                            </td>
                            <td className="px-4 py-3 text-sm text-center">
                              <span
                                className={`font-bold px-2 py-1 rounded ${
                                  session.pourcentage >= 80
                                    ? 'bg-green-100 text-green-700'
                                    : session.pourcentage >= 60
                                    ? 'bg-orange-100 text-orange-700'
                                    : 'bg-red-100 text-red-700'
                                }`}
                              >
                                {Number(session.pourcentage).toFixed(1)}%
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

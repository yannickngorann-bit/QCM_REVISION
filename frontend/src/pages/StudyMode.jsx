import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function StudyMode() {
  const { categorieId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showExplanations, setShowExplanations] = useState(false);
  const [categorie, setCategorie] = useState(null);

  useEffect(() => {
    loadData();
  }, [categorieId]);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { active: 'true' };
      if (categorieId) {
        params.categorie_id = categorieId;
        // Charger les infos de la catégorie
        try {
          const catRes = await api.get(`/categories/${categorieId}`);
          setCategorie(catRes.data);
        } catch (catError) {
          console.error('Erreur catégorie:', catError);
          // Continue même si la catégorie n'est pas trouvée
        }
      }

      const res = await api.get('/questions', { params });
      setQuestions(res.data);
    } catch (error) {
      console.error('Erreur chargement:', error);
      setError(error.response?.data?.message || 'Erreur lors du chargement des questions');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Erreur</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={loadData}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Réessayer
            </button>
            <Link
              to="/"
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <Link to="/" className="text-blue-600 hover:underline text-sm mb-2 block">
                ← Retour à l'accueil
              </Link>
              <h1 className="text-3xl font-bold text-gray-800">
                📖 Mode Révision
              </h1>
              {categorie && (
                <p className="text-gray-600 mt-1">
                  Catégorie : {categorie.nom}
                </p>
              )}
            </div>
            <Link
              to={categorieId ? `/quiz/${categorieId}` : '/quiz'}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              🎯 Passer le test
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {questions.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Aucune question disponible
            </h2>
            <p className="text-gray-600 mb-6">
              {categorie 
                ? `Il n'y a pas encore de questions dans la catégorie "${categorie.nom}".`
                : "Il n'y a pas encore de questions disponibles."
              }
            </p>
            <p className="text-sm text-gray-500 mb-6">
              L'administrateur doit ajouter des questions pour que vous puissiez réviser.
            </p>
            <Link 
              to="/" 
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Retour à l'accueil
            </Link>
          </div>
        ) : (
          <>
            {/* Contrôles */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <div className="flex justify-between items-center">
                <p className="text-gray-700">
                  <span className="font-semibold">{questions.length}</span> question(s) disponible(s)
                </p>
                <button
                  onClick={() => setShowExplanations(!showExplanations)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    showExplanations
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {showExplanations ? '✅ Masquer les réponses' : '👁️ Afficher les réponses'}
                </button>
              </div>
            </div>

            {/* Liste des questions */}
            <div className="space-y-6">
              {questions.map((q, index) => (
                <div key={q.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 text-blue-600 font-bold rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-medium text-gray-800 mb-4">
                        {q.question}
                      </p>

                      {showExplanations ? (
                        <div className="space-y-3">
                          <div className={`p-4 rounded-lg ${
                            q.reponse_correcte === 'VRAI' 
                              ? 'bg-green-50 border-2 border-green-500' 
                              : 'bg-gray-50 border border-gray-200'
                          }`}>
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{q.reponse_correcte === 'VRAI' ? '✅' : '⚪'}</span>
                              <span className="font-semibold">VRAI</span>
                              {q.reponse_correcte === 'VRAI' && (
                                <span className="ml-auto text-green-700 font-bold">
                                  ✓ Bonne réponse
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className={`p-4 rounded-lg ${
                            q.reponse_correcte === 'FAUX' 
                              ? 'bg-green-50 border-2 border-green-500' 
                              : 'bg-gray-50 border border-gray-200'
                          }`}>
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{q.reponse_correcte === 'FAUX' ? '✅' : '⚪'}</span>
                              <span className="font-semibold">FAUX</span>
                              {q.reponse_correcte === 'FAUX' && (
                                <span className="ml-auto text-green-700 font-bold">
                                  ✓ Bonne réponse
                                </span>
                              )}
                            </div>
                          </div>

                          {q.explication && (
                            <div className="mt-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                              <p className="text-sm font-semibold text-blue-800 mb-1">
                                💡 Explication :
                              </p>
                              <p className="text-gray-700">{q.explication}</p>
                            </div>
                          )}

                          {!q.explication && (
                            <div className="mt-4 p-3 bg-gray-50 rounded-lg border-l-4 border-gray-300">
                              <p className="text-sm text-gray-500 italic">
                                Aucune explication fournie pour cette question.
                              </p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="p-3 bg-gray-100 rounded-lg">
                            <span className="font-semibold">VRAI</span>
                          </div>
                          <div className="p-3 bg-gray-100 rounded-lg">
                            <span className="font-semibold">FAUX</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bouton pour passer le test */}
            <div className="mt-8 bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-lg text-gray-700 mb-4">
                Prêt à tester vos connaissances ?
              </p>
              <Link
                to={categorieId ? `/quiz/${categorieId}` : '/quiz'}
                className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors text-lg"
              >
                🎯 Commencer le test
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function QuizPage() {
  const { categorieId } = useParams();
  const navigate = useNavigate();
  
  const [questions, setQuestions] = useState([]);
  const [reponses, setReponses] = useState({});
  const [resultat, setResultat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [nomEtudiant, setNomEtudiant] = useState('');
  const [showNomInput, setShowNomInput] = useState(true);

  useEffect(() => {
    loadQuestions();
  }, [categorieId]);

  const loadQuestions = async () => {
    try {
      const params = {
        active: 'true'
      };
      if (categorieId) {
        params.categorie_id = categorieId;
      }
      
      const res = await api.get('/questions', { params });
      
      // Mélanger les questions
      const shuffled = res.data.sort(() => Math.random() - 0.5);
      setQuestions(shuffled);
    } catch (error) {
      console.error('Erreur chargement questions:', error);
      alert('Erreur lors du chargement des questions');
    } finally {
      setLoading(false);
    }
  };

  const handleReponse = (questionId, reponse) => {
    setReponses(prev => ({
      ...prev,
      [questionId]: reponse
    }));
  };

  const handleSubmit = async () => {
    // Vérifier que toutes les questions ont une réponse
    const nbReponses = Object.keys(reponses).length;
    if (nbReponses < questions.length) {
      const confirm = window.confirm(
        `Vous n'avez répondu qu'à ${nbReponses} questions sur ${questions.length}. Voulez-vous quand même soumettre ?`
      );
      if (!confirm) return;
    }

    try {
      const reponsesArray = Object.entries(reponses).map(([questionId, reponseDonnee]) => ({
        question_id: parseInt(questionId),
        reponse_donnee: reponseDonnee
      }));

      const res = await api.post('/quiz/submit', {
        nom_etudiant: nomEtudiant || 'Anonyme',
        categorie_id: categorieId ? parseInt(categorieId) : null,
        reponses: reponsesArray
      });

      setResultat(res.data);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Erreur soumission:', error);
      alert('Erreur lors de la soumission du quiz');
    }
  };

  const restart = () => {
    setReponses({});
    setResultat(null);
    setShowNomInput(true);
    loadQuestions();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Chargement du quiz...</div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Aucune question disponible</h2>
          <p className="text-gray-600 mb-6">
            Il n'y a pas encore de questions dans cette catégorie.
          </p>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  // Affichage du formulaire nom
  if (showNomInput) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-md">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4 text-center">Avant de commencer</h2>
          <p className="text-gray-600 mb-6 text-center">
            {questions.length} questions vous attendent !
          </p>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Votre nom (optionnel)
            </label>
            <input
              type="text"
              value={nomEtudiant}
              onChange={(e) => setNomEtudiant(e.target.value)}
              placeholder="Entrez votre nom"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={() => {
              setShowNomInput(false);
            }}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Commencer le quiz
          </button>

          <Link
            to="/"
            className="block text-center mt-4 text-gray-500 hover:text-gray-700"
          >
            ← Retour
          </Link>
        </div>
      </div>
    );
  }

  // Affichage des résultats
  if (resultat) {
    const pourcentage = resultat.pourcentage;
    let couleur = 'red';
    let message = 'Continuez à réviser !';
    
    if (pourcentage >= 80) {
      couleur = 'green';
      message = 'Excellent travail ! 🎉';
    } else if (pourcentage >= 60) {
      couleur = 'orange';
      message = 'Bon travail ! Encore quelques efforts.';
    }

    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Score */}
        <div className={`bg-white rounded-lg shadow-md p-8 mb-6 border-4 border-${couleur}-500`}>
          <h2 className="text-3xl font-bold text-center mb-4">Résultats</h2>
          <div className="text-center mb-6">
            <div className={`text-6xl font-bold text-${couleur}-600 mb-2`}>
              {resultat.score} / {resultat.total}
            </div>
            <div className={`text-3xl font-semibold text-${couleur}-600`}>
              {pourcentage.toFixed(1)}%
            </div>
            <p className="text-xl text-gray-600 mt-4">{message}</p>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={restart}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              🔄 Recommencer
            </button>
            <Link
              to="/"
              className="bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700"
            >
              🏠 Accueil
            </Link>
          </div>
        </div>

        {/* Détail des réponses */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold mb-6">📝 Correction détaillée</h3>
          <div className="space-y-6">
            {resultat.resultats.map((r, idx) => (
              <div
                key={r.question_id}
                className={`p-4 rounded-lg border-2 ${
                  r.est_correcte
                    ? 'bg-green-50 border-green-500'
                    : 'bg-red-50 border-red-500'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">
                    {r.est_correcte ? '✅' : '❌'}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 mb-2">
                      {idx + 1}. {r.question_texte}
                    </p>
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="font-medium">Votre réponse :</span>{' '}
                        <span className={r.est_correcte ? 'text-green-700' : 'text-red-700'}>
                          {r.reponse_donnee}
                        </span>
                      </p>
                      {!r.est_correcte && (
                        <p>
                          <span className="font-medium">Réponse correcte :</span>{' '}
                          <span className="text-green-700">{r.reponse_correcte}</span>
                        </p>
                      )}
                      {r.explication && (
                        <p className="text-gray-600 italic mt-2">
                          💡 {r.explication}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Affichage du quiz
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="bg-white rounded-lg shadow-md p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Quiz en cours
          </h1>
          <p className="text-gray-600">
            {Object.keys(reponses).length} / {questions.length} questions répondues
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{
                width: `${(Object.keys(reponses).length / questions.length) * 100}%`
              }}
            />
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6 mb-8">
          {questions.map((q, idx) => (
            <div key={q.id} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <p className="font-semibold text-lg text-gray-800 mb-4">
                {idx + 1}. {q.question}
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => handleReponse(q.id, 'VRAI')}
                  className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                    reponses[q.id] === 'VRAI'
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-green-500'
                  }`}
                >
                  ✓ VRAI
                </button>
                <button
                  onClick={() => handleReponse(q.id, 'FAUX')}
                  className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                    reponses[q.id] === 'FAUX'
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-red-500'
                  }`}
                >
                  ✗ FAUX
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Boutons actions */}
        <div className="flex gap-4">
          <button
            onClick={handleSubmit}
            disabled={Object.keys(reponses).length === 0}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            ✓ Valider le quiz
          </button>
          <Link
            to="/"
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            Annuler
          </Link>
        </div>
      </div>
    </div>
  );
}

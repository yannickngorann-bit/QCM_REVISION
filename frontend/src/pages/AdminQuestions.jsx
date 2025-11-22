import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function AdminQuestions() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filtreCategorie, setFiltreCategorie] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    categorie_id: '',
    question: '',
    reponse_correcte: 'VRAI',
    explication: '',
    active: true
  });

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/admin/login');
      return;
    }
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [questionsRes, categoriesRes] = await Promise.all([
        api.get('/questions'),
        api.get('/categories')
      ]);
      setQuestions(questionsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors du chargement des données');
    }
  };

  const openModal = (question = null) => {
    if (question) {
      setEditingQuestion(question);
      setFormData({
        categorie_id: question.categorie_id,
        question: question.question,
        reponse_correcte: question.reponse_correcte,
        explication: question.explication || '',
        active: question.active
      });
    } else {
      setEditingQuestion(null);
      setFormData({
        categorie_id: categories.length > 0 ? categories[0].id : '',
        question: '',
        reponse_correcte: 'VRAI',
        explication: '',
        active: true
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingQuestion(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.question.trim()) {
      alert('La question est obligatoire');
      return;
    }

    try {
      if (editingQuestion) {
        await api.put(`/questions/${editingQuestion.id}`, formData);
      } else {
        await api.post('/questions', formData);
      }
      loadData();
      closeModal();
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'enregistrement');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette question ?')) {
      return;
    }

    try {
      await api.delete(`/questions/${id}`);
      loadData();
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la suppression');
    }
  };

  const toggleActive = async (question) => {
    try {
      await api.put(`/questions/${question.id}`, {
        ...question,
        active: !question.active
      });
      loadData();
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la mise à jour');
    }
  };

  const questionsAffichees = filtreCategorie
    ? questions.filter(q => q.categorie_id === parseInt(filtreCategorie))
    : questions;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              📝 Gestion des Questions
            </h1>
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/admin')}
                className="text-gray-600 hover:text-gray-800"
              >
                Retour
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <button
              onClick={() => openModal()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              ➕ Nouvelle Question
            </button>

            <div className="flex gap-4 items-center">
              <label className="font-medium">Catégorie:</label>
              <select
                value={filtreCategorie}
                onChange={(e) => setFiltreCategorie(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2"
              >
                <option value="">Toutes</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nom}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Liste des questions */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {questionsAffichees.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              Aucune question trouvée
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Question
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Catégorie
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                      Réponse
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {questionsAffichees.map((q) => (
                    <tr key={q.id} className={!q.active ? 'bg-gray-50' : ''}>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 max-w-md">
                          {q.question}
                        </div>
                        {q.explication && (
                          <div className="text-xs text-gray-500 mt-1">
                            💡 {q.explication}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {q.categorie_nom}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            q.reponse_correcte === 'VRAI'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {q.reponse_correcte}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => toggleActive(q)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            q.active
                              ? 'bg-green-100 text-green-800 hover:bg-green-200'
                              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                          }`}
                        >
                          {q.active ? 'Actif' : 'Inactif'}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => openModal(q)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => handleDelete(q.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-4 text-gray-600 text-sm">
          Total: {questionsAffichees.length} question(s)
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-6">
                {editingQuestion ? 'Modifier la Question' : 'Nouvelle Question'}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block font-medium mb-2">
                      Catégorie *
                    </label>
                    <select
                      value={formData.categorie_id}
                      onChange={(e) =>
                        setFormData({ ...formData, categorie_id: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2"
                      required
                    >
                      <option value="">Sélectionner...</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.nom}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-medium mb-2">
                      Question *
                    </label>
                    <textarea
                      value={formData.question}
                      onChange={(e) =>
                        setFormData({ ...formData, question: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-2">
                      Réponse Correcte *
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="VRAI"
                          checked={formData.reponse_correcte === 'VRAI'}
                          onChange={(e) =>
                            setFormData({ ...formData, reponse_correcte: e.target.value })
                          }
                          className="mr-2"
                        />
                        <span className="px-4 py-2 bg-green-100 text-green-800 rounded-lg font-semibold">
                          VRAI
                        </span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="FAUX"
                          checked={formData.reponse_correcte === 'FAUX'}
                          onChange={(e) =>
                            setFormData({ ...formData, reponse_correcte: e.target.value })
                          }
                          className="mr-2"
                        />
                        <span className="px-4 py-2 bg-red-100 text-red-800 rounded-lg font-semibold">
                          FAUX
                        </span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium mb-2">
                      Explication
                    </label>
                    <textarea
                      value={formData.explication}
                      onChange={(e) =>
                        setFormData({ ...formData, explication: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24"
                      placeholder="Explication pour la correction..."
                    />
                  </div>

                  <div>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.active}
                        onChange={(e) =>
                          setFormData({ ...formData, active: e.target.checked })
                        }
                        className="mr-2"
                      />
                      <span className="font-medium">Question active</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {editingQuestion ? 'Enregistrer' : 'Créer'}
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

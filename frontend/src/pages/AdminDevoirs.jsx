import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function AdminDevoirs() {
  const navigate = useNavigate();
  const [devoirs, setDevoirs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    categorie_id: '',
    titre: '',
    description: '',
    duree_minutes: '',
    nombre_questions: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/admin/login');
      return;
    }
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [devoirsRes, categoriesRes] = await Promise.all([
        api.get('/devoirs'),
        api.get('/categories')
      ]);
      setDevoirs(devoirsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors du chargement des données');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        ...formData,
        duree_minutes: formData.duree_minutes ? parseInt(formData.duree_minutes) : null,
        nombre_questions: formData.nombre_questions ? parseInt(formData.nombre_questions) : null
      };

      if (editingId) {
        await api.put(`/devoirs/${editingId}`, data);
        alert('Devoir modifié avec succès');
      } else {
        await api.post('/devoirs', data);
        alert('Devoir ajouté avec succès');
      }

      setFormData({
        categorie_id: '',
        titre: '',
        description: '',
        duree_minutes: '',
        nombre_questions: ''
      });
      setEditingId(null);
      setShowForm(false);
      loadData();
    } catch (error) {
      console.error('Erreur:', error);
      alert(error.response?.data?.message || 'Erreur lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (devoir) => {
    setFormData({
      categorie_id: devoir.categorie_id,
      titre: devoir.titre,
      description: devoir.description || '',
      duree_minutes: devoir.duree_minutes || '',
      nombre_questions: devoir.nombre_questions || ''
    });
    setEditingId(devoir.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce devoir ?')) return;

    try {
      await api.delete(`/devoirs/${id}`);
      alert('Devoir supprimé avec succès');
      loadData();
    } catch (error) {
      console.error('Erreur:', error);
      alert(error.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  const handleCancel = () => {
    setFormData({
      categorie_id: '',
      titre: '',
      description: '',
      duree_minutes: '',
      nombre_questions: ''
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  // Regrouper les devoirs par catégorie
  const devoirsByCategorie = devoirs.reduce((acc, devoir) => {
    const catId = devoir.categorie_id;
    if (!acc[catId]) acc[catId] = [];
    acc[catId].push(devoir);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              📝 Gestion des Devoirs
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

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            {showForm ? '✖ Annuler' : '➕ Ajouter un devoir'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Modifier le devoir' : 'Nouveau devoir'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Catégorie *
                  </label>
                  <select
                    value={formData.categorie_id}
                    onChange={(e) => setFormData({ ...formData, categorie_id: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">-- Sélectionner --</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nom}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Titre du devoir *
                  </label>
                  <input
                    type="text"
                    value={formData.titre}
                    onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    placeholder="Ex: Devoir 1"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Description du devoir..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Durée (minutes)
                  </label>
                  <input
                    type="number"
                    value={formData.duree_minutes}
                    onChange={(e) => setFormData({ ...formData, duree_minutes: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: 30"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Nombre de questions suggéré
                  </label>
                  <input
                    type="number"
                    value={formData.nombre_questions}
                    onChange={(e) => setFormData({ ...formData, nombre_questions: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: 10"
                    min="1"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 transition-colors"
                >
                  {loading ? 'Enregistrement...' : editingId ? 'Modifier' : 'Ajouter'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">
            Devoirs existants ({devoirs.length})
          </h2>

          {devoirs.length === 0 ? (
            <p className="text-gray-500">Aucun devoir pour le moment.</p>
          ) : (
            <div className="space-y-6">
              {categories.map((categorie) => {
                const catDevoirs = devoirsByCategorie[categorie.id];
                if (!catDevoirs || catDevoirs.length === 0) return null;

                return (
                  <div key={categorie.id}>
                    <h3 className="text-lg font-bold text-gray-700 mb-3 border-b-2 border-blue-500 pb-2">
                      📚 {categorie.nom}
                    </h3>
                    <div className="space-y-3 pl-4">
                      {catDevoirs.map((devoir) => (
                        <div
                          key={devoir.id}
                          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h4 className="text-lg font-semibold text-gray-800">
                                {devoir.titre}
                              </h4>
                              {devoir.description && (
                                <p className="text-sm text-gray-600 mt-1">{devoir.description}</p>
                              )}
                              <div className="flex gap-4 mt-2 text-xs text-gray-500">
                                {devoir.duree_minutes && (
                                  <span>⏱️ {devoir.duree_minutes} min</span>
                                )}
                                {devoir.nombre_questions && (
                                  <span>📝 {devoir.nombre_questions} questions</span>
                                )}
                                <span>
                                  {devoir.active ? '✅ Actif' : '❌ Inactif'}
                                </span>
                              </div>
                            </div>
                            <div className="flex gap-2 ml-4">
                              <button
                                onClick={() => handleEdit(devoir)}
                                className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => handleDelete(devoir.id)}
                                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

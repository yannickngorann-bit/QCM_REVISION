import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import QuizPage from './pages/QuizPage';
import StudyMode from './pages/StudyMode';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminQuestions from './pages/AdminQuestions';
import AdminCategories from './pages/AdminCategories';
import AdminStats from './pages/AdminStats';
import AdminDevoirs from './pages/AdminDevoirs';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/quiz/:categorieId" element={<QuizPage />} />
        <Route path="/study" element={<StudyMode />} />
        <Route path="/study/:categorieId" element={<StudyMode />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/questions" element={<AdminQuestions />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/stats" element={<AdminStats />} />
        <Route path="/admin/devoirs" element={<AdminDevoirs />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;

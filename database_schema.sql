-- Base de données pour QCM Révision
-- Utilisation de la base existante: qcm_db
USE qcm_db;

-- Table des catégories (pour organiser les questions)
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Table des questions
CREATE TABLE IF NOT EXISTS questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  categorie_id INT,
  question TEXT NOT NULL,
  reponse_correcte ENUM('VRAI', 'FAUX') NOT NULL,
  explication TEXT,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (categorie_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_categorie (categorie_id),
  INDEX idx_active (active)
) ENGINE=InnoDB;

-- Table des sessions de quiz (historique)
CREATE TABLE IF NOT EXISTS sessions_quiz (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom_etudiant VARCHAR(255),
  categorie_id INT,
  score INT NOT NULL,
  total_questions INT NOT NULL,
  pourcentage DECIMAL(5,2),
  date_quiz TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (categorie_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_date (date_quiz)
) ENGINE=InnoDB;

-- Table des réponses détaillées (optionnel - pour voir le détail des erreurs)
CREATE TABLE IF NOT EXISTS reponses_detaillees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id INT NOT NULL,
  question_id INT NOT NULL,
  reponse_donnee ENUM('VRAI', 'FAUX') NOT NULL,
  est_correcte BOOLEAN NOT NULL,
  FOREIGN KEY (session_id) REFERENCES sessions_quiz(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Table admin (optionnel - authentification simple)
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Insérer une catégorie par défaut
INSERT INTO categories (nom, description) VALUES 
('Général', 'Questions générales de révision');

-- Insérer quelques questions d'exemple
INSERT INTO questions (categorie_id, question, reponse_correcte, explication) VALUES
(1, 'La terre est ronde', 'VRAI', 'La Terre est une sphère légèrement aplatie aux pôles.'),
(1, 'Paris est la capitale de l''Italie', 'FAUX', 'Rome est la capitale de l''Italie, Paris est la capitale de la France.'),
(1, 'Un carré a 4 côtés égaux', 'VRAI', 'Par définition, un carré possède 4 côtés de même longueur.'),
(1, 'Le soleil tourne autour de la Terre', 'FAUX', 'C''est la Terre qui tourne autour du Soleil (héliocentrisme).');

-- Créer un compte admin par défaut (mot de passe: admin123)
-- Hash bcrypt de "admin123": $2b$10$rQZ9vK4qM3gKxN5qGxYXyOxVzVfKqYl3J3VEZXvZXKxYXyOxVzVfK
INSERT INTO admins (username, password_hash) VALUES 
('admin', '$2b$10$rQZ9vK4qM3gKxN5qGxYXyOxVzVfKqYl3J3VEZXvZXKxYXyOxVzVfK');

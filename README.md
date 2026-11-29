# Gestion de tâches (Express)

Application web de gestion de tâches, réalisée pour un examen avec Node.js, Express, EJS et MySQL.

## Fonctionnalités

- Liste des tâches
- Ajout, modification et suppression d'une tâche
- Pour chaque tâche : titre, description, priorité, statut, date limite et responsable
- Tableau de bord avec statistiques (nombre de tâches, tâches terminées, pourcentage d'avancement...)

## Technologies

Node.js, Express, EJS, MySQL (mysql2) et Bootstrap.

## Installation

Il faut avoir Node.js et MySQL installés.

```bash
git clone https://github.com/Momod0u/Examen_Express_Gestion_taches.git
cd Examen_Express_Gestion_taches
npm install
```

Créer une base `projet_examen` dans MySQL avec une table `tache` (colonnes `id`, `titre`, `description`, `priorite`, `statut`, `date_limite`, `responsable`).

Adapter la connexion dans `config/db.js` (utilisateur et mot de passe MySQL).

## Lancer le projet

```bash
node app.js
```

Puis ouvrir http://localhost:4000.

# Documentation du projet Gestion des Tâches

## Présentation
Ce projet est une API Node.js permettant de gérer des utilisateurs, des membres et des tâches. Il permet d'enregistrer des membres, de créer des tâches et d'affecter chaque tâche à un membre.

## Structure du projet
```
app.js
index.js
package.json
config/
  db.js
middleware/
  auth.js
models/
  User.js
  Task.js
  membre.js
routes/
  auth.js
  membre.js
  tasks.js
```

## Modèles principaux
- **User** : Utilisateur classique (nom, email, mot de passe).
- **Membre** : Personne à qui on peut affecter une tâche (username, email, mot de passe).
- **Task** : Tâche à réaliser (titre, description, priorité, statut, date limite, user créateur, membre assigné).

## Routes principales
### Authentification
- `POST /auth/register` : Inscription d'un utilisateur.
- `POST /auth/login` : Connexion d'un utilisateur.

### Membres
- `POST /membre/register` : Enregistrement d'un membre.

### Tâches
- `POST /tasks` : Création d'une tâche (champ `membre` pour affecter la tâche).
- `GET /tasks` : Liste paginée des tâches de l'utilisateur connecté.
- `PUT /tasks/:id` : Modification d'une tâche (y compris l'affectation à un membre).
- `DELETE /tasks/:id` : Suppression d'une tâche.

## Sécurité
- Les routes de tâches sont protégées par un middleware d'authentification JWT (`middleware/auth.js`).

## Démarrage
1. Installer les dépendances : `npm install`
2. Configurer la base MongoDB dans `config/db.js`.
3. Lancer le projet : `nodemon index.js`

## Exemple de création de tâche
```json
{
  "titre": "Faire le rapport",
  "description": "Rédiger le rapport mensuel",
  "priorite": "haute",
  "dateLimite": "2025-08-20",
  "membre": "<id_du_membre>"
}
```

## URL du site gestion des tâches


## Auteur
Projet réalisé par Diallo Safiatou.

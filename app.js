const mongoose = require('mongoose');
const Membre = require('./models/membre'); // Importer le modèle Membre
const Tache = require('./models/Task'); // Importer le modèle Tâche

// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/votre_base_de_donnees', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('Connexion à la base de données réussie');
        
        // Exemple de création d'un membre
        const nouveauMembre = new Membre({
            nom: 'Safiatou Diallo',
            email: 'safi@gmail.com',
            role: 'cheffe de projet'
        });

        return nouveauMembre.save(); // Sauvegarde du membre
    })
    .then(membre => {
        console.log('Membre créé :', membre);

        // Création d'une tâche associée
        const nouvelleTache = new Tache({
            titre: 'Finaliser le rapport annuel',
            description: 'Terminer le rapport annuel pour la réunion.',
            status: 'en cours',
            priorite: 'haute',
            dateLimite: new Date('2025-08-20'),
            assigner: membre._id // Assignation à Alice
        });

        return nouvelleTache.save(); // Sauvegarde de la tâche
    })
    .then(tache => {
        console.log('Tâche créée :', tache);
    })
    .catch(err => {
        console.error('Erreur :', err);
    })
    .finally(() => {
        mongoose.connection.close(); // Fermeture de la connexion
    });
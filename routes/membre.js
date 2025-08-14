const express = require('express');
const router = express.Router();
const Membre = require('../models/membre'); // Assurez-vous que le chemin est correct

router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const nouvelMembre = new Membre({ username, email, password });
        await nouvelMembre.save();
        res.status(201).json({ message: 'Membre enregistré avec succès !' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de l\'enregistrement du membre.' });
    }
});

module.exports = router;
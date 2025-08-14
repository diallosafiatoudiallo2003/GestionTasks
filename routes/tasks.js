const express = require('express');
const Task = require('../models/Task');
const { verifyToken } = require('../middleware/auth');
const router = express.Router();

// Ajouter une tâche
// Ajouter une tâche et l'affecter à un membre
router.post('/', verifyToken, async (req, res) => {
    try {
        const { titre, description, status, priorite, dateLimite, membre } = req.body;
        const task = new Task({
            titre,
            description,
            status,
            priorite,
            dateLimite,
            user: req.user.id,
            membre // id du membre à qui la tâche est affectée
        });
        await task.save();
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la création de la tâche." });
    }
});

// Obtenir les tâches avec pagination
router.get('/', verifyToken, async (req, res) => {
    const { page = 1, limit = 10 } = req.query; // Valeurs par défaut
    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);

    const tasks = await Task.find({ user: req.user.id })
        .limit(limitNumber)
        .skip((pageNumber - 1) * limitNumber)
        .exec();

    const count = await Task.countDocuments({ user: req.user.id });

    res.json({
        totalPages: Math.ceil(count / limitNumber),
        currentPage: pageNumber,
        tasks,
    });
    });
// Modifier une tâche
// Modifier une tâche et l'affectation du membre
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const { titre, description, status, priorite, dateLimite, membre } = req.body;
        const update = {
            titre,
            description,
            status,
            priorite,
            dateLimite,
            membre // id du membre à qui la tâche est affectée
        };
        const task = await Task.findByIdAndUpdate(req.params.id, update, { new: true });
        res.json(task);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la modification de la tâche." });
    }
});

// Supprimer une tâche
router.delete('/:id', verifyToken, async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

module.exports = router;
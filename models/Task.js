const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    titre: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ['en cours', 'terminée'], default: 'en cours' },
    priorite: { type: String, enum: ['basse', 'moyenne', 'haute'], default: 'moyenne' },
    dateLimite: { type: Date },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    membre: { type: mongoose.Schema.Types.ObjectId, ref: 'Membre' } // Champ pour affecter la tâche à un membre
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
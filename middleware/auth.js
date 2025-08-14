const jwt = require('jsonwebtoken');

// Middleware pour vérifier le token JWT
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(403).send('Token is required');

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(401).send('Invalid token');
        req.user = user; // Ajoute les informations de l'utilisateur à la requête
        next(); // Passe à la prochaine fonction middleware
    });
};

module.exports = { verifyToken };
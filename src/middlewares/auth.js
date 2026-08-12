// Verifica el token JWT enviado en el header Authorization.
// Se usa en cualquier ruta que solo debe ser accesible para usuarios autenticados.

const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

function verificarToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No se proporciono un token de autenticacion' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.usuario = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token invalido o expirado' });
  }
}

module.exports = { verificarToken };

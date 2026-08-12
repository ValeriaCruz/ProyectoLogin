const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { verificarToken } = require('../middlewares/auth');
const { limiteLogin } = require('../middlewares/rateLimiter');
const {
  validarLogin,
  validarRegistro,
  manejarErroresValidacion,
} = require('../middlewares/validate');

// POST /api/auth/login - inicia sesion (con limite estricto de intentos)
router.post('/login', limiteLogin, validarLogin, manejarErroresValidacion, authController.login);

// POST /api/auth/registro - crea un nuevo usuario
router.post('/registro', validarRegistro, manejarErroresValidacion, authController.registrar);

// GET /api/auth/perfil - ruta protegida, requiere token valido
router.get('/perfil', verificarToken, authController.perfil);

module.exports = router;

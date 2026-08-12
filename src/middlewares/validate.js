// Reglas de validacion de entrada. Es la primera linea de defensa
// contra datos malformados o maliciosos, antes de que lleguen al controlador.

const { body, validationResult } = require('express-validator');

const validarLogin = [
  body('email')
    .isEmail().withMessage('El email no tiene un formato valido')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres'),
];

const validarRegistro = [
  body('nombre')
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('email')
    .isEmail().withMessage('El email no tiene un formato valido')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres')
    .matches(/\d/).withMessage('La contraseña debe incluir al menos un numero'),
];

function manejarErroresValidacion(req, res, next) {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array().map((e) => e.msg) });
  }
  next();
}

module.exports = { validarLogin, validarRegistro, manejarErroresValidacion };

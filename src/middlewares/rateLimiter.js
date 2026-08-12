// Limita la cantidad de peticiones por IP para prevenir fuerza bruta,
// especialmente critico en el endpoint de login.

const rateLimit = require('express-rate-limit');

// Limite general para toda la API
const limiteGeneral = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // 100 peticiones por IP en esa ventana
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Demasiadas peticiones. Intenta de nuevo mas tarde.' },
});

// Limite mas estricto especifico para login (previene fuerza bruta de contraseñas)
const limiteLogin = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10, // solo 10 intentos de login por IP en esa ventana
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Demasiados intentos de inicio de sesion. Intenta de nuevo en 15 minutos.' },
});

module.exports = { limiteGeneral, limiteLogin };

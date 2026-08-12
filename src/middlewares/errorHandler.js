// Middleware centralizado de manejo de errores.
// En produccion NUNCA se envia el stack trace ni detalles internos al cliente.

const logger = require('../utils/logger');

function errorHandler(err, req, res, next) {
  logger.error(`Error en ${req.method} ${req.path}`, err);

  const esProduccion = process.env.NODE_ENV === 'production';

  const statusCode = err.statusCode || 500;
  const mensaje = statusCode === 500 && esProduccion
    ? 'Ocurrio un error interno. Intenta nuevamente mas tarde.'
    : err.message;

  res.status(statusCode).json({
    error: mensaje,
    ...(esProduccion ? {} : { stack: err.stack }),
  });
}

function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: 'Ruta no encontrada' });
}

module.exports = { errorHandler, rutaNoEncontrada };

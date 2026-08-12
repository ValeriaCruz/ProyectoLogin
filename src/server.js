const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');

const { validarEntorno, PORT, CORS_ORIGIN } = require('./config/env');
const { limiteGeneral } = require('./middlewares/rateLimiter');
const { errorHandler, rutaNoEncontrada } = require('./middlewares/errorHandler');
const authRoutes = require('./routes/authRoutes');
const logger = require('./utils/logger');

// Valida que existan las variables de entorno criticas antes de continuar
validarEntorno();

const app = express();

// --- Middlewares de seguridad ---
app.use(helmet()); // Cabeceras HTTP seguras
app.use(cors({ origin: CORS_ORIGIN, credentials: true })); // CORS restringido al origen configurado
app.use(express.json({ limit: '10kb' })); // Limita el tamaño del body para evitar abuso
app.use(limiteGeneral); // Rate limiting general

// --- Archivos estaticos del front (HTML/CSS/JS) ---
app.use(express.static(path.join(__dirname, '..', 'public')));

// --- Rutas de la API ---
app.use('/api/auth', authRoutes);

// Ruta de verificacion de salud del servidor (util para monitoreo en produccion)
app.get('/api/health', (req, res) => {
  res.json({ estado: 'ok', fecha: new Date().toISOString() });
});

// --- Manejo de errores (siempre al final) ---
app.use(rutaNoEncontrada);
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Servidor corriendo en http://localhost:${PORT}`);
});

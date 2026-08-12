// Valida que las variables de entorno criticas existan antes de arrancar el servidor.
// Evita que la app arranque "a medias" con configuracion incompleta en produccion.

require('dotenv').config();

const variablesRequeridas = ['DATABASE_URL', 'JWT_SECRET'];

function validarEntorno() {
  const faltantes = variablesRequeridas.filter((variable) => !process.env[variable]);

  if (faltantes.length > 0) {
    console.error('Faltan variables de entorno requeridas:', faltantes.join(', '));
    console.error('Revisa tu archivo .env (usa .env.example como plantilla)');
    process.exit(1);
  }
}

module.exports = {
  validarEntorno,
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*',
};
